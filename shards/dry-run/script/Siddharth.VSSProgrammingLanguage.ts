import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// Not every release has the setup exe.
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'siddharth-1118',
		repo: 'vss-language',
		sortByVersion: true,
		assetRegex: '^VSS-.*Setup\\.exe$',
	});

	return {
		version: release.version,
		urls: () => release.urls().map((url) => ({ url, architecture: 'x64' as const })),
	};
});
