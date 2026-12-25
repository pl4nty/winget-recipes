import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';
import { match } from 'anthelion/helpers';

// Upstream versions come from the asset name (JPEGsnoop_v1_8_0a.zip is 1.8.0a), not the release tag.
// One release can hold several builds (1.8.0 and 1.8.0a), so take the highest.
export default defineShard(async () => {
	const release = await getLatestRelease({ owner: 'ImpulseAdventure', repo: 'JPEGsnoop', useLatestEndpoint: true });
	const asset = release.assets
		.filter((asset) => /^JPEGsnoop_v\d+(?:_\d+)+[a-z]?\.zip$/i.test(asset.name))
		.sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }))
		.at(-1);
	const {
		captures: { version },
	} = match(asset?.name, /^JPEGsnoop_v(?<version>\d+(?:_\d+)+[a-z]?)\.zip$/i, `No JPEGsnoop zip in ${release.tag}`);

	return {
		version: version!.replaceAll('_', '.'),
		urls: () => [asset!.browser_download_url],
	};
});
