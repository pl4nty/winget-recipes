import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// Tags (4.3.0-35) and installer metadata (3.35+<commit>) differ from PackageVersion, which upstream takes from the
// MSIX asset name without its trailing .0 (GnollHackM_3.35.435.0_x64.msix is 3.35.435).
export default defineShard(async () => {
	const release = await getLatestRelease({ owner: 'hyvanmielenpelit', repo: 'GnollHack', useLatestEndpoint: true });
	const regex = /^GnollHackM_(\d+\.\d+\.\d+)\.0_x64\.msix$/i;
	const asset = release.assets.find((a) => regex.test(a.name));
	if (!asset) throw new Error('No GnollHackM x64 MSIX asset on the latest release');

	return {
		version: regex.exec(asset.name)![1]!,
		urls: () => [asset.browser_download_url],
		releaseNotes: { source: 'github', owner: 'hyvanmielenpelit', repo: 'GnollHack', tag: release.rawTag },
	};
});
