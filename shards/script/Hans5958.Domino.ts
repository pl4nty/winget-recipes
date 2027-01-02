import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// Upstream tracks the nightly (prerelease) builds, so all releases are considered.
// Release tags are translation builds (en.5-nightly.<date>); the Domino version is only in the asset name (Domino<version>_Translated.zip).
export default defineShard(async () => {
	const release = await getLatestRelease({ owner: 'Hans5958', repo: 'Domino-English-Translation', kind: 'all' });
	// A release can have one asset per Domino version, so the highest is used.
	const number = (name: string) => Number(/^Domino(\d+)_Translated\.zip$/.exec(name)?.[1] ?? 0);
	const [asset] = release.assets.filter((a) => number(a.name) > 0).sort((a, b) => number(b.name) - number(a.name));
	if (!asset) throw new Error(`No Domino<version>_Translated.zip asset on ${release.rawTag}`);
	const version = String(number(asset.name));

	return {
		version,
		urls: () => [asset.browser_download_url],
		releaseNotes: { source: 'github', owner: 'Hans5958', repo: 'Domino-English-Translation', tag: release.rawTag, cleanup: false },
	};
});
