import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// Not every release has a Windows installer.
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'cake-tech',
		repo: 'cake_wallet',
		sortByVersion: true,
		assetRegex: '^Cake_Wallet_.*Windows.*\\.exe$',
	});

	return {
		version: release.version,
		urls: () => release.urls().map((url) => ({ url, architecture: 'x64' as const })),
	};
});
