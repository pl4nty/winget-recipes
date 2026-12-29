type Build = { zip?: { path: string } };
type Release = { version: string } & Record<string, Build | string>;

// Until 8.6.0 is released, the 8.6 branch is only in the QA feed. Afterwards the stable feed has it,
// and QA release candidates of later patch versions must not reach the stable package.
const BRANCH = '8.6';
const FEEDS = ['releases', 'qa'];

function php(regex: RegExp, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://downloads.php.net/~windows/releases/releases.json',
			regex,
		},
		urls: [
			`https://downloads.php.net/~windows/releases/archives/php-{version}-${file}Win32-{captures.toolset}-x64.zip`,
			`https://downloads.php.net/~windows/releases/archives/php-{version}-${file}Win32-{captures.toolset}-x86.zip`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.php.net/ChangeLog-8.php#{version}',
		},
	});
}

export default {
	'PHP.PHP.8.2': php(
		/"8\.2":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"ts-(?<toolset>v[cs]\d+)-x64"/i,
		'',
	),
	'PHP.PHP.8.3': php(
		/"8\.3":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"ts-(?<toolset>v[cs]\d+)-x64"/i,
		'',
	),
	'PHP.PHP.8.4': php(
		/"8\.4":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"ts-(?<toolset>v[cs]\d+)-x64"/i,
		'',
	),
	'PHP.PHP.8.5': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://downloads.php.net/~windows/releases/releases.json',
			regex: /"8\.5":\s*\{\s*"version":\s*"(?<version>8\.5\.\d+)(?<build>[^"]*)"/i,
		},
		urls: [
			'https://downloads.php.net/~windows/releases/archives/php-{version}{captures.build}-Win32-vs17-x64.zip',
			'https://downloads.php.net/~windows/releases/archives/php-{version}{captures.build}-Win32-vs17-x86.zip',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.php.net/ChangeLog-8.php#{version}',
		},
	}),
	'PHP.PHP.8.6': defineShard({
		strategy: async () => {
			for (const feed of FEEDS) {
				const releases = (await fetch(
					`https://downloads.php.net/~windows/${feed}/releases.json`,
				).then((response) => response.json())) as Record<string, Release>;
				const release = releases[BRANCH];
				if (!release) continue;
				const zip = (arch: string) => {
					const key = Object.keys(release).find(
						(key) => key.startsWith('ts-') && key.endsWith(`-${arch}`),
					);
					const path = key && (release[key] as Build).zip?.path;
					if (!path) throw new Error(`No PHP ${release.version} ${arch} build in the ${feed} feed`);
					return `https://downloads.php.net/~windows/${feed}/archives/${path}`;
				};
				// The stable feed appends a build number (8.5.12-1) that upstream versions leave out.
				const version = release.version.replace(/-\d+$/, '');

				return { version, data: { zip } };
			}
			throw new Error(`No PHP ${BRANCH} release found`);
		},
		urls: ({ data: { zip } }) => [zip('x64'), zip('x86')],
		releaseNotes: ({ version }) => ({
			releaseNotesUrl: `https://www.php.net/ChangeLog-8.php#${version.replace(/RC\d+$/i, '')}`,
		}),
	}),
	'PHP.PHP.NTS.8.2': php(
		/"8\.2":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"nts-(?<toolset>v[cs]\d+)-x64"/i,
		'nts-',
	),
	'PHP.PHP.NTS.8.3': php(
		/"8\.3":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"nts-(?<toolset>v[cs]\d+)-x64"/i,
		'nts-',
	),
	'PHP.PHP.NTS.8.4': php(
		/"8\.4":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"nts-(?<toolset>v[cs]\d+)-x64"/i,
		'nts-',
	),
	'PHP.PHP.NTS.8.5': php(
		/"8\.5":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"nts-(?<toolset>v[cs]\d+)-x64"/i,
		'nts-',
	),
};
