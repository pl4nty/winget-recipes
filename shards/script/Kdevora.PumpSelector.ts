import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// Current builds are in the releases tagged "release", "release#2", ...; the older v.1.x release is marked latest.
// The tags carry no version and the asset name only a build date, so read the version from the installer.
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'kdevoraSCHOOL42',
		repo: 'release-only',
		kind: 'all',
		tagRegex: '^release',
	});
	const asset = release.assets
		.filter(({ name }) => /^PumpSelector_Setup_.+\.exe$/.test(name))
		.sort((a, b) => a.created_at.localeCompare(b.created_at))
		.at(-1);
	if (!asset) throw new Error(`No PumpSelector_Setup asset on ${release.rawTag}`);

	return {
		version: { source: 'display' },
		urls: () => [asset.browser_download_url],
		state: asset.name,
	};
});
