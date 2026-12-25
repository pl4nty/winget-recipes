import { defineShard } from 'anthelion';
import { githubClient } from 'anthelion/config';
import { getReleaseByTag } from 'anthelion/github';
import { compareVersions } from 'anthelion/helpers';

// Stable releases are tagged "0.H-RELEASE", "0.I" or "0.I-1" (a point release) among thousands of
// daily experimental tags, and the asset names carry a build timestamp instead of the version.
export default defineShard(async () => {
	const owner = 'CleverRaven';
	const repo = 'Cataclysm-DDA';
	const { data: refs } = await githubClient.rest.git.listMatchingRefs({ owner, repo, ref: 'tags/0.' });
	const latest = refs
		.flatMap(({ ref }) => {
			const m = /^refs\/tags\/((\d+)\.([A-Z])(?:-(\d+))?)(-RELEASE)?$/.exec(ref);
			if (!m) return [];
			// Compare the letter as a number. 0.H and 0.H-RELEASE both exist, and the installers are on the latter.
			const key = [m[2], m[3]!.charCodeAt(0), m[4] ?? 0, m[5] ? 1 : 0].join('.');
			return [{ tag: ref.slice('refs/tags/'.length), version: m[1]!, key }];
		})
		.sort((a, b) => compareVersions(a.key, b.key))
		.at(-1);
	if (!latest) throw new Error('No stable release tag found');
	const release = await getReleaseByTag({ owner, repo, tag: latest.tag });
	const asset = release.assets.find((a) => /^cdda-windows-with-graphics-and-sounds-x64-[\d-]+\.zip$/.test(a.name));
	if (!asset) throw new Error(`No cdda-windows-with-graphics-and-sounds-x64 asset on ${latest.tag}`);

	return {
		version: latest.version,
		urls: () => [asset.browser_download_url],
	};
});
