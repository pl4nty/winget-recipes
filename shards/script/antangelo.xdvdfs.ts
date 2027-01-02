import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// The asset name ends in a commit hash, and the zip holds an x64 build.
export default defineShard(async () => {
	const { version, rawTag, urls } = await getLatestRelease({
		owner: 'antangelo',
		repo: 'xdvdfs',
		useLatestEndpoint: true,
		assetRegex: '^xdvdfs-windows-[0-9a-f]+\\.zip$',
	});
	const [url] = urls();
	if (!url) throw new Error(`No Windows zip found in ${rawTag}`);

	return {
		version,
		urls: () => [{ url, architecture: 'x64' }],
		releaseNotes: { source: 'github', owner: 'antangelo', repo: 'xdvdfs', tag: rawTag },
	};
});
