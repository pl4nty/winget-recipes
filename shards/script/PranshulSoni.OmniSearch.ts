import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// The setup was renamed from omnisearch to protonsearch, and not every release has one.
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'PranshulSoni',
		repo: 'protonsearch',
		sortByVersion: true,
		assetRegex: '^(?:omni|proton)search.*setup\\.exe$',
	});

	return {
		version: release.version,
		urls: () => release.urls().map((url) => ({ url, architecture: 'x64' as const })),
	};
});
