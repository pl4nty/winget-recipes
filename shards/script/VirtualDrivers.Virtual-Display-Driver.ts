import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// Newer releases can ship without the VDD Control zip.
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'VirtualDrivers',
		repo: 'Virtual-Display-Driver',
		sortByVersion: true,
		assetRegex: '^VDD\\.Control\\.[\\d.]+\\.zip$',
	});

	return {
		version: release.version,
		urls: () => release.urls().map((url) => ({ url, architecture: 'neutral' as const, nestedInstallerMatches: ['VDD Control.exe'] })),
	};
});
