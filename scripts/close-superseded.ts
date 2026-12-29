import 'anthelion/globals';
import { packageJobs } from 'anthelion/packages';
import { $ } from 'bun';

import { compareVersions } from './versions.ts';

// `bun scripts/close-superseded.ts [--close]` lists our open winget-pkgs PRs where the same or a newer version was merged
// after the PR was created, or where an older PR for the same package is open; --close closes them. "replace" shards are
// exempt from the older PR check, because the installer behind their older PR has changed.
const repo = 'microsoft/winget-pkgs';
type PR = { number: number; title: string; created_at: string; pull_request: { merged_at: string | null } };
const search = async (q: string): Promise<PR[]> =>
	(await $`gh api -X GET search/issues -f q=${`repo:${repo} is:pr ${q}`} -f per_page=100`.json()).items;
const parse = (title: string) => /^(?:New|Update) version: (\S+) version (\S+)/.exec(title)?.slice(1) ?? [];

const replaceShards = new Set<string>();
for (const { name, load } of await packageJobs('shards')) if ((await load()).replace) replaceShards.add(name.toLowerCase());
const oldest = new Map<string, PR>();

const open = await search('is:open author:@me');
for (const pr of open.sort((a, b) => a.number - b.number)) {
	const [id, version] = parse(pr.title);
	if (!id || !version) continue;
	const merged = (await search(`is:merged merged:>${pr.created_at} in:title ${id}`)).find((other) => {
		const [otherId, otherVersion] = parse(other.title);
		return (
			otherId?.toLowerCase() === id.toLowerCase() &&
			other.pull_request.merged_at! > pr.created_at &&
			compareVersions(otherVersion!, version) >= 0
		);
	});
	const duplicateOf = replaceShards.has(id.toLowerCase()) ? undefined : oldest.get(id.toLowerCase());
	const supersededBy = merged ?? duplicateOf;
	if (!supersededBy) oldest.set(id.toLowerCase(), pr);
	if (supersededBy && process.argv.includes('--close')) await $`gh pr close ${pr.number} -R ${repo}`.quiet();
	if (supersededBy) console.log(`#${pr.number}\t${pr.title}\t#${supersededBy.number}\t${supersededBy.title}`);
	await Bun.sleep(2100); // 30 searches per minute
}
