import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';
import { match } from 'anthelion/helpers';

// The v2.0.1 release ships POTATO.Browser.Setup.2.0.0.exe, so the version comes from the file name.
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'Rohit978',
		repo: 'potato-browser',
		kind: 'all',
		sortByVersion: true,
		assetRegex: String.raw`^POTATO\.Browser\.Setup\.\d+(?:\.\d+)+\.exe$`,
	});
	const urls = release.urls();
	const {
		captures: { version },
	} = match(urls[0], /Setup\.(?<version>\d+(?:\.\d+)+)\.exe$/, 'No POTATO Browser setup on the latest release');

	return { version: version!, urls: () => urls };
});
