import { appendFile, readFile, writeFile } from 'node:fs/promises';

import Papa from 'papaparse';

// `bun scripts/missed-releases.ts <log>` runs in the same step as `bun test:shard all --dry-run`, after it.
// It replaces the manifests in the step summary with the versions that have no pull request and the shards that failed.
// The manifests stay in the log. GitHub drops a summary of more than 1 MiB, and shows only 10 notices per step.
const DAYS = 2;

const rows = Papa.parse<string[]>(await readFile('maintainers.csv', 'utf8'), { skipEmptyLines: true }).data.slice(1);
const maintainer = (id: string) => {
	const key = id.toLowerCase();
	const [, logins = '', evidence = ''] =
		rows.find(([pattern = '']) => pattern.toLowerCase() === key) ??
		rows.find(([pattern = '']) => pattern.endsWith('.*') && `${key}.`.startsWith(pattern.toLowerCase().slice(0, -1))) ??
		[];
	// Publishers have evidence of their automation. Other bots have package lists that scripts/maintainers.ts reads.
	return { logins: logins.replaceAll(';', ', ') || 'none', publisher: Boolean(evidence) };
};

const summary = process.env.GITHUB_STEP_SUMMARY!;
const manifests = (await readFile(summary, 'utf8')).split(/^(?=#### )/m);
const found = new Map<string, { id: string; version: string; released?: string; logins: string; publisher: boolean }>();
for (const manifest of manifests) {
	const [, path, version, id] = /^#### (manifests\/.*\/([^/]+)\/([^/]+)\.installer\.yaml)$/m.exec(manifest) ?? [];
	if (!path || !version || !id || found.has(path)) continue;
	const { ok } = await fetch(`https://raw.githubusercontent.com/microsoft/winget-pkgs/master/${path}`, { method: 'HEAD' });
	if (ok) continue;
	const released = /^\s*ReleaseDate: ['"]?(\d{4}-\d{2}-\d{2})/m.exec(manifest)?.[1];
	found.set(path, { id, version, released, ...maintainer(id) });
}

// Most publishers send a pull request within a day of the release. A version without a release date counts as missed.
const oldest = new Date(Date.now() - DAYS * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
const versions = [...found.values()].sort((a, b) => (a.released ?? '').localeCompare(b.released ?? '') || a.id.localeCompare(b.id));
const missed = versions.filter(({ released }) => !released || released <= oldest);
const failed = [...(await readFile(process.argv[2]!, 'utf8')).matchAll(/Error running (\S+?)(?:\u001b\[\d+m)*\n(.*)/g)].map(
	([, id, error]) => ({ id: id!, error: error!.replace(/\u001b\[\d+m/g, '').replaceAll('|', '\\|') }),
);

const table = (title: string, list: typeof versions) =>
	list.length
		? [`### ${title} (${list.length})`, '', '| Package | Version | Released | Maintainer |', '| --- | --- | --- | --- |']
				.concat(list.map(({ id, version, released, logins }) => `| ${id} | ${version} | ${released ?? 'unknown'} | ${logins} |`))
				.join('\n') + '\n\n'
		: '';
const publishers = missed.filter(({ publisher }) => publisher);
await writeFile(
	summary,
	table('Releases that a publisher missed', publishers) +
		table('Releases that another bot missed', missed.filter(({ publisher }) => !publisher)) +
		table(`Released in the last ${DAYS} days, no pull request yet`, versions.filter((version) => !missed.includes(version))),
);
if (failed.length)
	await appendFile(
		summary,
		`### Shards that failed, so a missed release does not show (${failed.length})\n\n| Package | Error |\n| --- | --- |\n` +
			failed.map(({ id, error }) => `| ${id} | ${error} |\n`).join(''),
	);

if (publishers.length)
	console.log(
		`::warning title=${publishers.length} releases that a publisher missed::${publishers.map(({ id, version }) => `${id} ${version}`).join(', ')}`,
	);
console.log(`${missed.length} missed releases, ${versions.length - missed.length} new releases, ${failed.length} failed shards`);
