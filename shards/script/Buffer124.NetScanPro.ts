import { defineShard } from 'anthelion';
import { getLatestReleaseFromRedirect } from 'anthelion/github';
import { match } from 'anthelion/helpers';

// Upstream writes PackageVersion with a lowercase "v" (v1.0.0) for tags like V1.0.0; JSON shards always strip it.
export default defineShard(async () => {
	const { rawTag } = await getLatestReleaseFromRedirect({ owner: 'Buffer124', repo: 'netscan-pro' });
	const {
		groups: [version],
	} = match(rawTag, /^v(\d+(?:\.\d+)+)$/i, `Unexpected netscan-pro tag ${rawTag}`);

	return {
		version: `v${version}`,
		urls: () => [`https://github.com/Buffer124/netscan-pro/releases/download/${rawTag}/NetScanPro.exe`],
		releaseNotes: { source: 'github', owner: 'Buffer124', repo: 'netscan-pro', tag: rawTag },
	};
});
