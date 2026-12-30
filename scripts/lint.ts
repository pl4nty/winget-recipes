import { glob, mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';

import 'anthelion/globals';
import { loadGroup } from 'anthelion/packages';
import { $ } from 'bun';
import Papa from 'papaparse';

import { compareVersions } from './versions.ts';

// `bun scripts/lint.ts` checks every shard. With --dry-run it also compares the manifests that
// `bun test:shard --dry-run` lists in the step summary with the latest winget-pkgs manifests,
// so it must run in the same step.
type Report = (file: string, message: string) => void;
type Rule = (shards: string[], report: Report) => Promise<void>;

// A member of a group is `<file>#<PackageIdentifier>`.
const fileOf = (shard: string) => shard.split('#')[0]!;
const id = (shard: string) => shard.split('#')[1] ?? basename(shard).replace(/\.ts$/, '');
// Shards in shards/dry-run only show new versions: Anthelion submits only from shards.
const dryRunOnly = (shard: string) => shard.startsWith('shards/dry-run/');
// The fields the rules read. A custom strategy is a function, and urls and releaseNotes can be callbacks.
type Url = string | { url: string; overrides?: { Architecture?: string } };
type Definition = {
	strategy: unknown;
	github?: Record<string, unknown>;
	version?: unknown;
	state?: unknown;
	urls?: Url[] | (() => unknown);
	releaseNotes?: Record<string, unknown> | (() => unknown);
};
const load = async (shard: string): Promise<Definition> => {
	const { default: definition } = await import(`../${fileOf(shard)}`);
	return shard.includes('#') ? definition[id(shard)] : definition;
};
const literalUrls = ({ urls }: Definition) =>
	(Array.isArray(urls) ? urls : []).map((entry) => (typeof entry === 'string' ? entry : entry.url));

// Anthelion loads only <PackageIdentifier>.ts files, so a shard in the old JSON format or folders would never run.
const shardFiles: Rule = async (shards, report) => {
	for (const file of await Array.fromAsync(glob('shards/**/*.*')))
		if (!/^shards\/(?:dry-run\/)?[^/]+\.ts(?:\.disabled)?$/.test(file)) report(file, 'anthelion only loads shards/<PackageIdentifier>.ts files');
	// Anthelion stops the whole run when two shards in a folder have the same Id.
	const seen = new Map<string, string>();
	for (const shard of shards) {
		const key = `${dirname(shard)}/${id(shard).toLowerCase()}`;
		if (seen.has(key)) report(shard, `${id(shard)} is already in ${fileOf(seen.get(key)!)}`);
		seen.set(key, shard);
	}
};

// The logins whose packages scripts/maintainers.ts finds. Every other login needs evidence of its automation.
const TRUSTED = new Set(['spectopo', 'UnownBot', 'damn-good-b0t', 'KarbitsCode']);

// pl4nty approved these exceptions once, on 2026-12-30: rows from the validation list of winget-pkgs, and Mouseww.Prometheus.
// Only pl4nty can approve another one: an agent must not add or replace a row, or raise this number. Lower it when a row is removed.
const EXCEPTION = 'One-off exception approved by pl4nty on 2026-12-30: https://github.com/microsoft/winget-pkgs/';
const EXCEPTIONS = 88;

// A shard in shards would race another maintainer, and a dry-run shard without one means that nobody updates the package.
const maintained: Rule = async (shards, report) => {
	const rows = Papa.parse<string[]>(await readFile('maintainers.csv', 'utf8'), { skipEmptyLines: true })
		.data.slice(1)
		.map(([pattern = '', logins = '', evidence = '']) => ({
			pattern,
			evidence,
			others: logins.split(';').filter((login) => login && login !== (process.env.GITHUB_REPOSITORY_OWNER ?? 'pl4nty')),
		}));
	const maintainers = new Map(rows.map(({ pattern, others }) => [pattern.toLowerCase(), others]));
	const wildcards = [...maintainers].filter(([pattern]) => pattern.endsWith('.*'));
	// Wildcards come from winget-pkgs .package files.
	for (const { pattern, others, evidence } of rows.filter(({ pattern }) => !pattern.endsWith('.*'))) {
		const unproven = others.filter((login) => !TRUSTED.has(login));
		if (unproven.length && !evidence)
			report('maintainers.csv', `${pattern} has no evidence that ${unproven.join(', ')} updates it`);
		if (evidence && !evidence.startsWith('https://') && !evidence.startsWith(EXCEPTION))
			report('maintainers.csv', `${pattern} has evidence that is not a link`);
		if (!unproven.length && evidence && !evidence.startsWith(EXCEPTION))
			report('maintainers.csv', `${pattern} has evidence, but scripts/maintainers.ts adds the rows for ${others.join(', ')}`);
	}
	const exceptions = rows.filter(({ evidence }) => evidence.startsWith(EXCEPTION)).length;
	if (exceptions !== EXCEPTIONS)
		report('maintainers.csv', `${exceptions} rows are one-off exceptions, but pl4nty approved ${EXCEPTIONS}`);
	const live = new Set(shards.filter((shard) => !dryRunOnly(shard)).map((shard) => id(shard).toLowerCase()));
	for (const shard of shards) {
		const key = id(shard).toLowerCase();
		const others = [
			...(maintainers.get(key) ?? []),
			...wildcards.filter(([pattern]) => `${key}.`.startsWith(pattern.slice(0, -1))).flatMap(([, logins]) => logins),
		];
		if (!dryRunOnly(shard)) {
			if (others.length) report(shard, `package is maintained by ${others.join(', ')}`);
		} else if (live.has(key)) report(shard, 'package also has a shard in shards');
		else if (!others.length) report(shard, 'dry-run shard has no maintainer in maintainers.csv, so nobody updates the package');
	}
};

// Shard `urls` replace the URLs these strategies resolve, so a literal URL reuses the old installer.
const URL_STRATEGIES = new Set(['appinstaller', 'electron-builder', 'ms-download-center', 'redirect-match', 'tauri', 'todesktop']);
const shardUrls: Rule = async (shards, report) => {
	for (const shard of shards) {
		const definition = await load(shard);
		const { strategy, github } = definition;
		const resolves =
			strategy === 'github-release' ? (github?.method ?? 'redirect') !== 'redirect' : URL_STRATEGIES.has(String(strategy));
		const literal = literalUrls(definition).some((url) => /^https?:\/\//.test(url) && !url.includes('{'));
		if (resolves && literal) report(shard, `shard replaces the ${strategy} strategy URLs with literal URLs`);
	}
};

// Shards must resolve the latest version, so a version or a static URL must not be fixed.
const hardcodedVersion: Rule = async (shards, report) => {
	for (const shard of shards) {
		const { strategy, version, state } = await load(shard);
		if (typeof strategy === 'function') {
			const contents = await readFile(fileOf(shard), 'utf8');
			if (/\bversion\s*:\s*['"`]\d[^'"`{$]*['"`]/.test(contents)) report(shard, 'shard hardcodes its version');
			continue;
		}
		if (typeof version === 'string' && !version.includes('{')) report(shard, `shard hardcodes version ${version}`);
		// Dry runs read the version from the file each time, so dry-run shards need no state.
		if (strategy === 'static' && !state && !dryRunOnly(shard))
			report(shard, 'static shard without state can only resubmit the version at its URL');
	}
};

// Anthelion compares version-state/<PackageIdentifier> before each update, so a missing file resubmits the current version.
const versionState: Rule = async (shards, report) => {
	for (const shard of shards) {
		if ((await load(shard)).state && !(await Bun.file(`version-state/${id(shard)}`).exists()))
			report(shard, `shard returns state but version-state/${id(shard)} is missing`);
	}
};

// Every releaseNotes source sets ReleaseNotesUrl, and komac gets release notes for GitHub release installers by default.
const releaseNotesUrl: Rule = async (shards, report) => {
	for (const shard of shards) {
		const definition = await load(shard);
		const github = literalUrls(definition).some((url) => /^https:\/\/github\.com\/[^/]+\/[^/]+\/releases\/download\//.test(url));
		if (definition.strategy !== 'github-release' && !github && !definition.releaseNotes)
			report(shard, 'shard does not set releaseNotes, so manifests have no ReleaseNotesUrl');
	}
};

// A releaseNotesUrl alone gives no ReleaseNotes, and CI has no GROQ_API_KEY, so AI cleanup drops both fields.
const releaseNotesText: Rule = async (shards, report) => {
	for (const shard of shards) {
		const { strategy, releaseNotes } = await load(shard);
		if (!releaseNotes || typeof strategy === 'function' || typeof releaseNotes === 'function') continue;
		if (!releaseNotes.source)
			report(shard, 'releaseNotes sets only releaseNotesUrl, so manifests have no ReleaseNotes');
		else if (releaseNotes.source !== 'github' && releaseNotes.cleanup !== false)
			report(shard, 'releaseNotes uses AI cleanup, which drops ReleaseNotes and ReleaseNotesUrl without GROQ_API_KEY');
	}
};

const githubReleaseNotes: Rule = async (shards, report) => {
	for (const shard of shards) {
		const { strategy, github, releaseNotes } = await load(shard);
		if (strategy !== 'github-release' || !releaseNotes) continue;
		if (
			typeof releaseNotes === 'function' ||
			releaseNotes.source !== 'github' ||
			Object.entries(releaseNotes).every(([key, value]) => key === 'source' || github?.[key] === value)
		)
			report(shard, 'github-release shards get GitHub release notes by default, so set releaseNotes only for notes from another repo');
	}
};

// Ports winget-cli's name normalization (src/AppInstallerCommonCore/NameNormalization.cpp, via winget-types),
// which komac uses to leave out an ARP DisplayName that matches the PackageName.
const LEGAL_ENTITY_SUFFIXES = new Set(
	'ab,ad,ag,aps,as,asa,bv,co,cv,doo,ev,ges,gesmbh,gmbh,inc,kg,ks,ps,llc,lp,ltd,ltda,mbh,nv,plc,sl,pty,pvt,sa,sarl,sc,sca,sp,spa,srl,sro,company,corp,corporation,holding,holdings,incorporated,limited,subsidiary'.split(','),
);
const LOCALES = new Set(
	'af-za,am-et,ar-ae,ar-bh,ar-dz,ar-eg,ar-iq,ar-jo,ar-kw,ar-lb,ar-ly,ar-ma,arn-cl,ar-om,ar-qa,ar-sa,ar-sy,ar-tn,ar-ye,as-in,ba-ru,be-by,bg-bg,bn-bd,bn-in,bo-cn,br-fr,ca-es,ca-es-valencia,co-fr,cs-cz,cy-gb,da-dk,de-at,de-ch,de-de,de-li,de-lu,dsb-de,dv-mv,el-gr,en-au,en-bz,en-ca,en-gb,en-ie,en-in,en-jm,en-my,en-nz,en-ph,en-sg,en-tt,en-us,en-za,en-zw,es-ar,es-bo,es-cl,es-co,es-cr,es-do,es-ec,es-es,es-gt,es-hn,es-mx,es-ni,es-pa,es-pe,es-pr,es-py,es-sv,es-us,es-uy,es-ve,et-ee,eu-es,fa-ir,fi-fi,fil-ph,fo-fo,fr-be,fr-ca,fr-ch,fr-fr,fr-lu,fr-mc,fy-nl,ga-ie,gd-db,gl-es,gsw-fr,gu-in,he-il,hi-in,hr-ba,hr-hr,hsb-de,hu-hu,hy-am,id-id,ig-ng,ii-cn,is-is,it-ch,it-it,ja-jp,ka-ge,kk-kz,kl-gl,km-kh,kn-in,kok-in,ko-kr,ky-kg,lb-lu,lo-la,lt-lt,lv-lv,mi-nz,mk-mk,ml-in,mn-mn,moh-ca,mr-in,ms-bn,ms-my,mt-mt,nb-no,ne-np,nl-be,nl-nl,nn-no,nso-za,oc-fr,or-in,pa-in,pl-pl,prs-af,ps-af,pt-br,pt-pt,qut-gt,quz-bo,quz-ec,quz-pe,rm-ch,ro-ro,ru-ru,rw-rw,sah-ru,sa-in,se-fi,se-no,se-se,si-lk,sk-sk,sl-si,sma-no,sma-se,smj-no,smj-se,smn-fi,sms-fi,sq-al,sv-fi,sv-se,sw-ke,syr-sy,ta-in,te-in,th-th,tk-tm,tn-za,tr-tr,tt-ru,ug-cn,uk-ua,ur-pk,vi-vn,wo-sn,xh-za,yo-ng,zh-cn,zh-hk,zh-mo,zh-sg,zh-tw,zu-za,az-cyrl-az,az-latn-az,bs-cyrl-ba,bs-latn-ba,ha-latn-ng,iu-cans-ca,iu-latn-ca,mn-mong-cn,sr-cyrl-ba,sr-cyrl-cs,sr-cyrl-me,sr-cyrl-rs,sr-latn-ba,sr-latn-cs,sr-latn-me,sr-latn-rs,tg-cyrl-tj,tzm-latn-dz,uz-cyrl-uz,uz-latn-uz'.split(','),
);
const ARCHITECTURES = [
	/(?:^|[^\p{L}\p{Nd}])(?<target>(?:64[\\/]32|32[\\/]64)[\p{Pd}\p{Pc}\p{Z}]?BITS?(?:\sEDITION)?)/diu,
	/(?:^|[^\p{L}\p{Nd}])(?<target>X64|AMD64|X86(?:[\p{Pd}\p{Pc}]64))(?:(?<edition>\sEDITION)|\P{Nd}|$)/diu,
	/(?:^|[^\p{L}\p{Nd}])(?<target>64[\p{Pd}\p{Pc}\p{Z}]?BITS?(?:\sEDITION)?)/diu,
	/(?:^|[^\p{L}\p{Nd}])(?<target>X32|X86)(?:(?<edition>\sEDITION)|\P{Nd}|$)/diu,
	/(?:^|[^\p{L}\p{Nd}])(?<target>32[\p{Pd}\p{Pc}\p{Z}]?BITS?(?:\sEDITION)?)/diu,
];
const LOCALE = /(?:^|[^A-Z])(?:(?<valencia>[A-Z]{2,3}(?:-(?:CANS|CYRL|LATN|MONG))?-[A-Z]{2}-VALENCIA)|(?<target>[A-Z]{2,3}(?:-(?:CANS|CYRL|LATN|MONG))?-[A-Z]{2})(?:[^A-Z]|$))/dgiu;
const SAP_PACKAGE = /^(?:[\p{Lu}\p{Nd}]+[._])+[\p{Lu}\p{Nd}]+(?:-(?:\p{Nd}+\.)+\p{Nd}+)(?:-(?:\p{Lu}{2}(?:_\p{Lu}{2})?|CORE))(?:-(?:\p{Lu}{2}|\p{Nd}{2}))$/iu;
const KB_NUMBER = /\((KB\d+)\)/giu;
const VERSION_PREFIX = '(?:V|VER|VERSI(?:O|Ó)N|VERSÃO|VERSIE|WERSJA|BUILD|RELEASE|RC|SP)';
const PREFIX = '(?:P|V|R|VER|VERSI(?:O|Ó)N|VERSÃO|VERSIE|WERSJA|BUILD|RELEASE|RC|SP)';
const CLEANUP = [
	/^(?:ROBLOX\s(?:PLAYER|STUDIO))(?<target>\sFOR\s.*)/diu,
	/^(?:BOMGAR\s(?:JUMP CLIENT|(?:ACCESS|REPRESENTATIVE) CONSOLE|BUTTON)|EMBEDDED CALLBACK)(?<target>\s.*)/diu,
	/(?<target>^\(.*?\))/diu,
	/(?<target>\(\s*\)|\[\s*\]|"\s*")/diu,
	/(?<target>\(CHANGE #\d{1,2} TO [CDEF]:\\(?:.+?\\)*[^\s]*\\?\))/diu,
	/(?<target>\([CDEF]:\\(?:.+?\\)*[^\s]*\\?\))/diu,
	/(?<target>"[CDEF]:\\(?:.+?\\)*[^\s]*\\?")/diu,
	/(?<target>(?:(?:INSTALLED\sAT|IN)\s)?[CDEF]:\\(?:.+?\\)*[^\s]*\\?)/diu,
	new RegExp(`(?:^|[^\\p{L}])(?<target>(?:${VERSION_PREFIX}\\P{L})?\\p{Lu}\\p{Nd}+(?:[\\p{Po}\\p{Pd}\\p{Pc}]\\p{Nd}+)+)`, 'diu'),
	new RegExp(`(?:^|[^\\p{L}])(?<target>${VERSION_PREFIX}\\P{L}?\\p{Nd}+(?:[\\p{Po}\\p{Pd}\\p{Pc}]\\p{Nd}?(?:RC|B|A|R|SP|K)?\\p{Nd}+)+(?:[\\p{Po}\\p{Pd}\\p{Pc}]?[\\p{L}\\p{Nd}]+)*)`, 'diu'),
	/(?<target>\p{Nd}+(?:[\p{Po}\p{Pd}\p{Pc}]\p{Nd}?(?:RC|B|A|R|SP|K)?\p{Nd}+)+(?:[\p{Po}\p{Pd}\p{Pc}]?[\p{L}\p{Nd}]+)*)/diu,
	new RegExp(`(?<target>FOR\\s${PREFIX}(?:\\P{L}|\\P{L}\\p{L})?(?:\\p{Nd}|\\.\\p{Nd})+(?:RC|B|A|R|V|SP)?\\p{Nd}?)`, 'diu'),
	new RegExp(`(?:^|[^\\p{L}])(?<target>${PREFIX}(?:\\P{L}|\\P{L}\\p{L})?(?:\\p{Nd}|\\.\\p{Nd})+(?:RC|B|A|R|V|SP)?\\p{Nd}?)`, 'diu'),
	/(?<target>\sEN\s*$)/diu,
	/(?<target>\([^()]*\)|\[[^[\]]*\])/du,
	/(?<target>\p{Ps}.*\p{Pe}|".*")/du,
	/(?:^|[^\p{L}])(?<target>(?:HTTPS?|FTP):\/\/)/diu,
	/(?<target>^[^\p{L}\p{Nd}]+|[^\p{L}\p{Nd}]+$)/du,
];
const WHITESPACE = /^[ \f\n\r\t\v]+|[ \f\n\r\t\v]+$/g;

function removeAll(expression: RegExp, input: string): [string, boolean] {
	let removed = false;
	for (let match = expression.exec(input); match?.indices?.groups?.target; match = expression.exec(input)) {
		const [start] = match.indices.groups.target;
		const [, end] = match.indices.groups.edition ?? match.indices.groups.target;
		input = input.slice(0, start) + input.slice(end);
		removed = true;
	}
	return [input, removed];
}

function normalizeName(name: string) {
	let result = name.toLowerCase().normalize('NFKC').replace(WHITESPACE, '');
	const at = result.indexOf('@@', 3);
	if (at >= 0) result = result.slice(0, at);
	while (result.length >= 2 && ((result.startsWith('"') && result.endsWith('"')) || (result.startsWith('(') && result.endsWith(')'))))
		result = result.slice(1, -1);
	if (SAP_PACKAGE.test(result)) return result;

	for (const expression of ARCHITECTURES) {
		let removed;
		[result, removed] = removeAll(expression, result);
		if (removed) break;
	}
	for (LOCALE.lastIndex = 0; ; ) {
		const match = LOCALE.exec(result);
		if (!match) break;
		const [start, end] = match.indices!.groups!.valencia ?? match.indices!.groups!.target!;
		if (LOCALES.has(result.slice(start, end))) {
			result = result.slice(0, start) + result.slice(end);
			LOCALE.lastIndex = 0;
		} else LOCALE.lastIndex = end;
	}
	result = result.replace(KB_NUMBER, '$1');
	for (let removed = true; removed; ) {
		removed = false;
		for (const expression of CLEANUP) {
			let changed;
			[result, changed] = removeAll(expression, result);
			removed ||= changed;
		}
	}
	let normalized = '';
	for (const token of result.split(/[^\p{L}\p{Nd}+&]/u).filter((token) => token.replace(WHITESPACE, ''))) {
		if (normalized && LEGAL_ENTITY_SUFFIXES.has(token)) continue;
		normalized += token;
	}
	return normalized.replace(/[^\p{L}\p{Nd}]/gu, '');
}

const DEFAULT_LOCALE = /^ManifestType:\s*defaultLocale\s*$/m;
const ROOT = new Set(['PackageIdentifier', 'PackageVersion', 'ManifestType', 'ManifestVersion']);
// komac drops InstallerLocale, Platform, Scope and UpgradeBehavior on update, and shards cannot set them.
// komac sets ReleaseDate only from a Last-Modified header. ReleaseNotes text is optional; ReleaseNotesUrl is not.
const IGNORED = /(^|\.)(InstallerLocale|Platform|ReleaseDate|ReleaseNotes|Scope|UpgradeBehavior)(\[\])?$/;
// komac writes ReleaseNotesUrl only to the default locale.
const DEFAULT_LOCALE_ONLY = /(^|\.)ReleaseNotesUrl$/;
// Fields the schema does not allow in a manifest type; komac drops them.
const MISPLACED: Record<string, RegExp> = {
	version: /^(?!(PackageIdentifier|PackageVersion|DefaultLocale|ManifestType|ManifestVersion)$)/,
	locale: /^Moniker$/,
};

const commandName = (path: unknown) => String(path ?? '').split(/[\\/]/).at(-1)!.replace(/\.exe$/i, '').toLowerCase();

// Counts each field path without array indexes. Root installer fields count once per installer,
// so komac moving a field between the root and the installers is not a drop.
function fields(yaml: string, arp: Record<string, unknown> = {}) {
	const manifest = Bun.YAML.parse(yaml) as Record<string, unknown>;
	if (Array.isArray(manifest.Installers)) {
		const shared = Object.entries(manifest).filter(([key]) => !ROOT.has(key) && key !== 'Installers');
		for (const [key] of shared) delete manifest[key];
		// Like winget, installer switches override the root switches one by one.
		const root = Object.fromEntries(shared) as Record<string, object>;
		manifest.Installers = manifest.Installers.map((installer) => ({
			...root,
			...installer,
			InstallerSwitches: { ...root.InstallerSwitches, ...installer.InstallerSwitches },
		}));
		// komac leaves out ARP values that match the package (DisplayName and Publisher after normalization,
		// DisplayVersion as a version) or the installer type.
		for (const installer of manifest.Installers as Record<string, unknown>[]) {
			const InstallerType = installer.InstallerType === 'zip' ? installer.NestedInstallerType : installer.InstallerType;
			// komac clears ARP entries and installation metadata on portable installers; winget writes its own.
			if (InstallerType === 'portable') {
				delete installer.AppsAndFeaturesEntries;
				delete installer.InstallationMetadata;
			}
			// winget ignores nested files outside a zip, and an alias on anything but a nested portable. The default alias is the file name.
			delete installer.PortableCommandAlias;
			if (installer.InstallerType !== 'zip') {
				delete installer.NestedInstallerFiles;
				delete installer.NestedInstallerType;
			} else
				for (const file of (installer.NestedInstallerFiles ?? []) as Record<string, unknown>[])
					if (InstallerType !== 'portable' || commandName(file.PortableCommandAlias) === commandName(file.RelativeFilePath))
						delete file.PortableCommandAlias;
			for (const entry of (installer.AppsAndFeaturesEntries ?? []) as Record<string, unknown>[])
				for (const [key, value] of Object.entries({ ...arp, DisplayVersion: manifest.PackageVersion, InstallerType }))
					if (
						value !== undefined &&
						(String(entry[key]) === String(value) ||
							((key === 'DisplayName' || key === 'Publisher') &&
								normalizeName(String(entry[key])) === normalizeName(String(value))) ||
							(key === 'DisplayVersion' && entry[key] !== undefined && compareVersions(String(entry[key]), String(value)) === 0))
					)
						delete entry[key];
		}
	}
	const counts = new Map<string, number>();
	const walk = (value: unknown, path: string) => {
		if (value && typeof value === 'object') {
			for (const [key, child] of Object.entries(value)) {
				walk(child, Array.isArray(value) ? `${path}[]` : path ? `${path}.${key}` : key);
			}
		} else if (value !== false && value !== null) {
			// false is the default of every boolean field, and komac leaves defaults and empty fields out.
			counts.set(path, (counts.get(path) ?? 0) + 1);
		}
	};
	walk(manifest, '');
	return counts;
}

type DryRun = {
	shard: string;
	latest: string;
	versions: string[];
	version: string;
	stable: string[];
	raws: Map<string, string>;
	yamls: Map<string, string | undefined>;
	// The installer manifest of the version before latest, if any.
	previous?: string;
};
// Upstream versions keep one format, so a newer version must use the same prefix, separators, part count and zero padding.
function formatDifference(version: string, latest: string) {
	const [ours, theirs] = [version, latest].map((value) => /^(\D*)(\d+(?:[.+_-]\d+)*)/.exec(value));
	if (!ours || !theirs) return;
	if (ours[1]!.toLowerCase() !== theirs[1]!.toLowerCase()) return `prefix "${ours[1]}" instead of "${theirs[1]}"`;
	const [a, b] = [ours[2]!, theirs[2]!].map((core) => core.split(/[.+_-]/));
	if (a.length !== b.length) return `${a.length} parts instead of ${b.length}`;
	const [as, bs] = [ours[2]!, theirs[2]!].map((core) => core.replace(/\d/g, ''));
	if (as !== bs) return `separators "${as}" instead of "${bs}"`;
	const padded = (part: string, other: string) => part.length > 1 && part.startsWith('0') && other.length < part.length;
	if (a.some((part, i) => padded(part, b[i]!) || padded(b[i]!, part))) return 'different zero padding';
}

// Text after the numeric core (-insider, -beta.1, +hash), which a stable Id's upstream versions usually lack.
const suffix = (version: string) => version.replace(/^\D*\d+(?:[.+_-]\d+)*/, '');

const separators = (version: string) => [...new Set(version.replace(/[\w]/g, ''))].sort().join('');

// A package Id ending in one of these is a prerelease channel of the package without it.
const CHANNEL = /\/(?:alpha|beta|canary|dev|experimental|insiders?|nightly|pre|prerelease|preview|rc)$/i;

// Pairs each dry-run manifest from the step summary with the latest winget-pkgs manifest of the same name.
let loaded: Promise<DryRun[]> | undefined;
const dryRuns = (shards: string[]) =>
	(loaded ??= (async () => {
		const summary = await readFile(process.env.GITHUB_STEP_SUMMARY!, 'utf8');
		const generated = new Map(
			[...summary.matchAll(/^#### (.+)\n\n```yaml\n([\s\S]*?)\n```$/gm)].map(([, path, yaml]) => [path!, yaml!]),
		);
		const packages = [...new Set([...generated.keys()].map((path) => dirname(dirname(path))))];
		if (packages.length === 0) return [];

		const dir = await mkdtemp(join(tmpdir(), 'lint-'));
		await $`git clone --quiet --depth 1 --filter=blob:none --sparse https://github.com/microsoft/winget-pkgs.git ${dir}`;
		const parents = packages.filter((pkg) => CHANNEL.test(pkg)).map(dirname);
		await $`git -C ${dir} sparse-checkout set --no-cone ${[...packages, ...parents].map((pkg) => `/${pkg}/*/*.yaml`)}`.quiet();

		return Promise.all(
			packages.map(async (pkg) => {
				const identifier = pkg.split('/').slice(2).join('.').toLowerCase();
				const shard = shards.find((shard) => id(shard).toLowerCase() === identifier) ?? pkg;
				const paths = await Array.fromAsync(glob(`${pkg}/*/*.yaml`, { cwd: dir }));
				const versions = [...new Set(paths.map((path) => basename(dirname(path))))].sort(compareVersions);
				const latest = versions.at(-1)!;
				const version = [...generated.keys()].find((path) => dirname(dirname(path)) === pkg)!.split('/').at(-2)!;
				const stable = CHANNEL.test(pkg)
					? [...new Set((await Array.fromAsync(glob(`${dirname(pkg)}/*/*.yaml`, { cwd: dir }))).map((path) => basename(dirname(path))))]
					: [];
				const raws = new Map<string, string>();
				for (const path of paths.filter((path) => basename(dirname(path)) === latest))
					raws.set(basename(path), await readFile(join(dir, path), 'utf8'));
				// komac writes locales in canonical case (en-us becomes en-US).
				const lower = new Map([...generated].map(([path, yaml]) => [path.toLowerCase(), yaml]));
				const yamls = new Map([...raws.keys()].map((name) => [name, lower.get(`${pkg}/${version}/${name}`.toLowerCase())]));
				const before = versions.at(-2);
				const previousPath = before && paths.find((path) => basename(dirname(path)) === before && path.endsWith('.installer.yaml'));
				const previous = previousPath ? await readFile(join(dir, previousPath), 'utf8') : undefined;
				return { shard, latest, versions, version, stable, raws, yamls, previous };
			}),
		);
	})());

const droppedFields: Rule = async (shards, report) => {
	for (const { shard, latest, raws, yamls } of await dryRuns(shards)) {
		if (dryRunOnly(shard)) continue;
		// komac writes ReleaseNotesUrl for a GitHub release only when the release has notes.
		const { strategy, releaseNotes } = await load(shard);
		const githubNotes = strategy === 'github-release' && !releaseNotes;
		const [beforeArp, afterArp] = [raws, yamls].map((files) => {
			const yaml = [...files.values()].find((yaml) => yaml && DEFAULT_LOCALE.test(yaml));
			const { PackageName, Publisher } = (yaml ? Bun.YAML.parse(yaml) : {}) as Record<string, unknown>;
			return { DisplayName: PackageName, Publisher };
		});
		for (const [name, raw] of raws) {
			const yaml = yamls.get(name);
			const { ManifestType } = Bun.YAML.parse(raw) as { ManifestType?: string };
			// A new installer type (e.g. burn to portable zip) legitimately drops the old type's fields.
			const types = (yaml: string) => new Set(installers(yaml).map(({ InstallerType }) => InstallerType));
			if (yaml && name.endsWith('.installer.yaml') && types(yaml).isDisjointFrom(types(raw))) continue;
			const before = fields(raw, beforeArp);
			const defaultLocale = DEFAULT_LOCALE.test(raw);
			const after = yaml === undefined ? new Map<string, number>() : fields(yaml, afterArp);
			for (const [field, count] of before) {
				const kept = after.get(field) ?? 0;
				if (
					kept < count &&
					!IGNORED.test(field) &&
					!MISPLACED[ManifestType ?? '']?.test(field) &&
					(defaultLocale || !DEFAULT_LOCALE_ONLY.test(field)) &&
					!(githubNotes && field === 'ReleaseNotesUrl')
				)
					report(shard, `${name}: dry run drops ${field} (${count} in ${latest}, ${kept} in dry run)`);
			}
		}
	}
};

const installers = (yaml: string) => {
	const { Installers = [], ...root } = Bun.YAML.parse(yaml) as Record<string, unknown> & {
		Installers?: Record<string, unknown>[];
	};
	return Installers.map((installer) => ({ ...root, ...installer }));
};
const counts = (values: unknown[]) => values.map(String).sort().join(', ');
// Where the installer comes from: the GitHub repository, else the host without its subdomains.
const source = (url: unknown) => {
	const { hostname, pathname } = new URL(String(url));
	if (hostname === 'github.com') return `github.com/${pathname.split('/').slice(1, 3).join('/')}`.toLowerCase();
	const labels = hostname.split('.');
	return labels.slice(/^(?:ac|co|com|gov|net|org)$/.test(labels.at(-2)!) && labels.at(-1)!.length === 2 ? -3 : -2).join('.');
};
// A download that redirects (a renamed GitHub repository, a vendor CDN) has the same source as each URL it redirects to.
const redirects = async (url: string) => {
	const sources = [source(url)];
	for (let hop = 0; hop < 10; hop++) {
		const response = await fetch(url, { headers: { Range: 'bytes=0-0' }, redirect: 'manual' }).catch(() => undefined);
		await response?.body?.cancel().catch(() => undefined);
		const location = response?.headers.get('location');
		if (!location) break;
		url = new URL(location, url).href;
		sources.push(source(url));
	}
	return sources;
};
// komac detects a more specific type than the one upstream declares.
const REFINED = new Set(['msi>wix', 'wix>msi', 'exe>burn', 'exe>inno', 'exe>msi', 'exe>nullsoft', 'exe>wix']);

// dropped-fields counts fields, so it misses values that change: architectures, scopes, types, sources and versions.
const dryRunValues: Rule = async (shards, report) => {
	for (const { shard, latest, versions, raws, yamls, previous } of await dryRuns(shards)) {
		const name = [...raws.keys()].find((name) => name.endsWith('.installer.yaml'));
		const yaml = name && yamls.get(name);
		if (!name || !yaml) continue;
		const [before, after] = [installers(raws.get(name)!), installers(yaml)];
		const version = String(Bun.YAML.parse(yaml).PackageVersion);
		if (compareVersions(version, latest) < 0) report(shard, `${name}: dry run version ${version} is lower than ${latest}`);
		else if (compareVersions(version, latest) === 0 && version !== latest)
			report(shard, `${name}: dry run version ${version} is ${latest} written differently`);
		else if (/[\s()]/.test(version) && !/[\s()]/.test(latest))
			report(shard, `${name}: dry run version ${version} has spaces or brackets, unlike ${latest}`);
		// Some vendors keep two formats (Liberica PSU 17.0.21.0.3+5, CSPU 17.0.21.1+5), so a recent upstream format with the
		// latest's separators also passes. A recent format without them (Liberica 17.0.20.10, merged by mistake) doesn't.
		else if (
			formatDifference(version, latest) &&
			!versions
				.slice(-3)
				.some((upstream) => !formatDifference(version, upstream) && separators(upstream) === separators(latest))
		)
			report(shard, `${name}: dry run version ${version} is not written like ${latest}: ${formatDifference(version, latest)}`);
		else if (suffix(version) && !versions.slice(-3).some(suffix))
			report(shard, `${name}: dry run version ${version} has suffix "${suffix(version)}", unlike recent upstream versions`);
		const line = versionLine(shard);
		if (line && versionLine(shard, latest) && !versionLine(shard, version))
			report(shard, `${name}: dry run version ${version} is not in the ${line} line of the package Id, unlike ${latest}`);
		const hashes = new Set(before.map((installer) => installer.InstallerSha256));
		if (version !== latest && after.every((installer) => hashes.has(installer.InstallerSha256)))
			report(shard, `${name}: dry run version ${version} has the same installers as ${latest}`);
		// winget uses PackageVersion when an installer has no DisplayVersion.
		const displayVersions = (list: Record<string, unknown>[], version: string) =>
			list.flatMap(
				(installer) =>
					(installer.AppsAndFeaturesEntries as { DisplayVersion?: unknown }[] | undefined)?.map((entry) =>
						String(entry.DisplayVersion ?? version),
					) ?? [version],
			);
		const used = new Set(displayVersions(before, latest));
		// An installer that always reports the same DisplayVersion: upstream already reuses it across versions.
		const reused = new Set(previous ? displayVersions(installers(previous), versions.at(-2)!) : []);
		for (const displayVersion of new Set(displayVersions(after, version)))
			if (version !== latest && used.has(displayVersion) && !reused.has(displayVersion))
				report(shard, `${name}: dry run DisplayVersion ${displayVersion} is already used by ${latest}`);

		const remaining = after.map((installer) => installer.Architecture);
		const missing = before.filter((installer) => {
			const at = remaining.indexOf(installer.Architecture);
			if (at >= 0) remaining.splice(at, 1);
			return at < 0;
		});
		// komac may narrow a neutral installer to the architectures it contains; other changes need human review.
		const narrowed = missing.length > 0 && missing.every((installer) => installer.Architecture === 'neutral') && after.length > 0;
		// A url with an explicit architecture overrides komac on purpose, so it may drop an architecture upstream declared wrongly.
		const { urls } = await load(shard);
		const pinned = Array.isArray(urls) && urls.some((url) => typeof url === 'object' && url.overrides?.Architecture);
		if (missing.length && !pinned && !narrowed) {
			const [had, has] = [before, after].map((list) => counts(list.map((installer) => installer.Architecture)));
			report(shard, `${name}: dry run architectures ${has} do not cover ${had} in ${latest}`);
		}
		if (before.length === after.length) {
			const [scopes, scoped] = [before, after].map((list) => counts(list.map((i) => i.Scope)));
			// komac may drop Scope (an unset scope covers any) or add one; only a changed scope fails.
			const unset = after.filter((i) => !i.Scope).length;
			const kept = after.map((i) => i.Scope).filter(Boolean);
			const changed = before.filter((i) => i.Scope && !kept.splice(kept.indexOf(i.Scope), kept.includes(i.Scope) ? 1 : 0).length);
			if (changed.length > unset)
				report(shard, `${name}: dry run scopes ${scoped} differ from ${scopes} in ${latest}`);
			const [types, typed] = [before, after].map((list) => list.map((i) => String(i.InstallerType)).sort());
			// Pair equal types first, then refinements, so sort order cannot misalign them (msi, nullsoft vs nullsoft, wix).
			const left = [...typed];
			const take = (match: (type: string) => boolean) => {
				const at = left.findIndex(match);
				if (at >= 0) left.splice(at, 1);
				return at >= 0;
			};
			const unmatched = types.filter((type) => !take((other) => other === type));
			if (unmatched.some((type) => !take((other) => REFINED.has(`${type}>${other}`))))
				report(shard, `${name}: dry run installer types ${typed.join(', ')} differ from ${types.join(', ')} in ${latest}`);
		}

		const sources = new Set(before.map((installer) => source(installer.InstallerUrl)));
		if (after.some((installer) => !sources.has(source(installer.InstallerUrl))))
			for (const url of new Set(before.map((installer) => String(installer.InstallerUrl))))
				for (const redirect of await redirects(url)) sources.add(redirect);
		for (const url of new Set(after.map((installer) => String(installer.InstallerUrl)))) {
			if (/^https:\/\/github\.com\/[^/]+\/winget-pkgs\//i.test(url))
				report(shard, `${name}: dry run downloads from a winget-pkgs repository: ${url}`);
			else if (!sources.has(source(url)))
				report(shard, `${name}: dry run downloads from ${source(url)}, which ${latest} does not use`);
		}
	}
};

// An Id ending in a version (Microsoft.MSXML.4, Microsoft.WindowsSDK.10.0.26100, Aptivi.Nitrocid.0.1.0.x) is one version line.
// Without a version, returns the line; with one, whether the version is in it.
function versionLine(shard: string, version?: string) {
	const line = /(?:\.(?:\d+|x))+$/i.exec(id(shard))?.[0].slice(1).replace(/(?:\.x)+$/i, '');
	if (!line || /x/i.test(line)) return undefined;
	if (version === undefined) return line;
	return version === line || version.startsWith(`${line}.`) || version.startsWith(`${line}+`) || version.startsWith(`${line}-`);
}

// Static checks on the generated manifests, for values winget-pkgs validation rejects.
const NON_WINDOWS = /(?:^|[^a-z])(?:linux|darwin|macos|osx|mac|musl|android|freebsd)(?:[^a-z]|$)|\.(?:dmg|pkg|appimage|deb|rpm|apk|tar\.gz|tgz|tar\.xz)$/i;
// winget-pkgs Policy-Test-1.8 (banking) flags these words in descriptions.
const POLICY_WORDS = /bank/i;
// Policy-Test-2.7 (adult) flags these only sometimes: the same text has passed and failed.
const MAYBE_POLICY_WORDS = /explicit/i;

// Komac copies switches and other values from the latest upstream manifest, which a shard can't change, so only problems
// the dry run adds are reported.
const manifestValues: Rule = async (shards, report) => {
	for (const { shard, raws, yamls } of await dryRuns(shards)) {
		for (const [name, yaml] of yamls) {
			if (!yaml) continue;
			const raw = raws.get(name);
			const upstream = new Set(raw ? manifestProblems(name, raw) : []);
			for (const problem of manifestProblems(name, yaml, raw)) if (!upstream.has(problem)) report(shard, problem);
		}
	}
};

const MSI_SILENT = /^\/(q[nbr]?|quiet|passive)(?![=\w])/i;
const OWN_SILENT: Record<string, RegExp> = {
	burn: /^[/-](q|quiet|s|silent|passive)(?![=\w])/i,
	inno: /^\/(very)?silent(?![=\w])/i,
	msi: MSI_SILENT,
	nullsoft: /^\/S(?![=\w])/,
	wix: MSI_SILENT,
};

function installerSwitches(yaml: string) {
	const root = (Bun.YAML.parse(yaml) as { InstallerSwitches?: Record<string, unknown> }).InstallerSwitches;
	return installers(yaml).map((installer) => ({ ...root, ...(installer.InstallerSwitches as Record<string, unknown> | undefined) }));
}

function manifestProblems(name: string, yaml: string, upstream?: string) {
	const problems: string[] = [];
	if (name.endsWith('.installer.yaml')) {
		const switchesOf = installerSwitches(yaml);
		// Komac keeps the upstream switches when it corrects exe to the real installer type. They do no harm if that type accepts them.
		const copied = upstream ? installerSwitches(upstream) : [];
		const seen = new Set<string>();
		for (const [index, installer] of installers(yaml).entries()) {
			const type = String(installer.InstallerType === 'zip' ? installer.NestedInstallerType : installer.InstallerType);
			const where = `${name}: ${installer.Architecture} ${installer.InstallerType}`;
			// winget knows the silent switches of every installer type but exe, and merges root and installer switches key by key.
			const switches = switchesOf[index]!;
			for (const key of ['Silent', 'SilentWithProgress'])
				if (type !== 'exe' && switches[key] !== undefined && !(OWN_SILENT[type]?.test(String(switches[key])) && copied.some((old) => old[key] === switches[key])))
					problems.push(`${where} installer sets ${key} switches (${switches[key]}), which only exe installers need`);
			if (installer.InstallerType === 'zip' && !installer.NestedInstallerType)
				problems.push(`${where} installer has no NestedInstallerType`);
			if (installer.NestedInstallerType === 'portable' && !(installer.NestedInstallerFiles as unknown[] | undefined)?.length)
				problems.push(`${where} installer has no NestedInstallerFiles`);
			const file = new URL(String(installer.InstallerUrl)).pathname.split('/').at(-1)!;
			if (NON_WINDOWS.test(decodeURIComponent(file))) problems.push(`${where} installer is not for Windows: ${file}`);
			const key = [installer.Architecture, type, installer.Scope, installer.InstallerLocale].map(String).join('|');
			if (seen.has(key)) problems.push(`${where} installer duplicates another entry (architecture, type, scope and locale)`);
			seen.add(key);
		}
	} else
		for (const field of ['ShortDescription', 'Description']) {
			const text = (Bun.YAML.parse(yaml) as Record<string, unknown>)[field];
			const word = typeof text === 'string' && POLICY_WORDS.exec(text)?.[0];
			if (word) problems.push(`${name}: ${field} contains "${word}", which winget-pkgs policy tests flag`);
		}
	return problems;
}

const policyWords: Rule = async (shards, report) => {
	for (const { shard, yamls } of await dryRuns(shards))
		for (const [name, yaml] of yamls) {
			if (!yaml || name.endsWith('.installer.yaml')) continue;
			for (const field of ['ShortDescription', 'Description']) {
				const text = (Bun.YAML.parse(yaml) as Record<string, unknown>)[field];
				const word = typeof text === 'string' && MAYBE_POLICY_WORDS.exec(text)?.[0];
				if (word) report(shard, `${name}: ${field} contains "${word}", which winget-pkgs policy tests may flag`);
			}
		}
};

// GitHub answers anonymous page requests from CI runners with 503, so github.com URLs are checked through the API.
function githubApi(url: string) {
	const { hostname, pathname } = new URL(url);
	if (hostname !== 'github.com') return;
	const [owner, repo, kind, ref, ...path] = pathname.split('/').filter(Boolean).map(decodeURIComponent);
	if (!owner) return;
	const api = 'https://api.github.com';
	if (!repo) return `${api}/users/${owner}`;
	if (kind === 'blob' && ref && path.length) return `${api}/repos/${owner}/${repo}/contents/${path.join('/')}?ref=${ref}`;
	if (kind === 'releases' && ref === 'tag' && path.length) return `${api}/repos/${owner}/${repo}/releases/tags/${path.join('/')}`;
	return `${api}/repos/${owner}/${repo}`;
}

// winget-pkgs URL validation fails a manifest whose URLs answer with an error.
const URL_FIELD = /Url$/;
const metadataUrls: Rule = async (shards, report) => {
	for (const { shard, yamls } of await dryRuns(shards)) {
		if (dryRunOnly(shard)) continue;
		const urls = new Map<string, string>();
		for (const [name, yaml] of yamls) {
			if (!yaml || name.endsWith('.installer.yaml')) continue;
			const walk = (value: unknown, key = '') => {
				if (typeof value === 'string' && URL_FIELD.test(key) && /^https?:\/\//.test(value)) urls.set(value, name);
				else if (value && typeof value === 'object')
					for (const [child, nested] of Object.entries(value)) walk(nested, Array.isArray(value) ? key : child);
			};
			walk(Bun.YAML.parse(yaml));
		}
		await Promise.all(
			[...urls].map(async ([url, name]) => {
				let status = 0;
				for (let attempt = 0; attempt < 2 && !(status >= 200 && status < 400); attempt++) {
					const response = await fetch(githubApi(url) ?? url, {
						headers: githubApi(url) && process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {},
						signal: AbortSignal.timeout(30_000),
					}).catch(() => undefined);
					await response?.body?.cancel().catch(() => undefined);
					status = response?.status ?? 0;
				}
				// The API doesn't know renamed branches or pages such as /sponsors; github.com does.
				if (status === 404 && githubApi(url))
					if ((await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(30_000) }).catch(() => undefined))?.ok) status = 200;
				// Sites often block or rate-limit CI runners (403, 429, timeouts) while letting the validator through.
				if (status >= 400 && status !== 403 && status !== 429) report(shard, `${name}: ${url} answers ${status}`);
			}),
		);
	}
};

// A prerelease channel should not get a version of its stable package.
const prereleaseChannel: Rule = async (shards, report) => {
	for (const { shard, version, stable } of await dryRuns(shards))
		if (stable.includes(version)) report(shard, `dry run version ${version} is a release of the stable package`);
};

const rules: Record<string, Rule> = process.argv.includes('--dry-run')
	? {
			'dropped-fields': droppedFields,
			'dry-run-values': dryRunValues,
			'prerelease-channel': prereleaseChannel,
			'manifest-values': manifestValues,
			'metadata-urls': metadataUrls,
			'policy-words': policyWords,
		}
	: {
			'shard-files': shardFiles,
			maintained,
			'shard-urls': shardUrls,
			'hardcoded-version': hardcodedVersion,
			'version-state': versionState,
			'release-notes-url': releaseNotesUrl,
			'release-notes-text': releaseNotesText,
			'github-release-notes': githubReleaseNotes,
		};

const WARNINGS = new Set(['release-notes-url', 'release-notes-text', 'policy-words']);
// Pull requests get warnings and maintainer errors for their own files only: GitHub shows only 10 warnings per step,
// and other maintainers change their package lists at any time. The daily Update Maintainers run checks every shard.
const changed = process.env.BASE && (await $`git diff --name-only ${process.env.BASE} HEAD`.text()).split('\n');
const shards: string[] = [];
for (const file of (await Array.fromAsync(glob('shards/{*,dry-run/*}.ts'))).sort()) {
	if (file.endsWith('.Group.ts')) shards.push(...Object.keys(await loadGroup(file)).map((member) => `${file}#${member}`));
	else shards.push(file);
}
let errors = 0;
for (const [name, rule] of Object.entries(rules)) {
	await rule(shards, (shard, message) => {
		const file = fileOf(shard);
		const level = WARNINGS.has(name) ? 'warning' : 'error';
		if ((level === 'warning' || name === 'maintained') && changed && !changed.includes(file)) return;
		if (level === 'error') errors++;
		// Annotations without a line show only in the check run, not on the pull request's changed files.
		console.log(`::${level} file=${file},line=1,title=${name}::${shard === file ? '' : `${id(shard)}: `}${message}`);
	});
}
if (errors > 0) process.exit(1);
