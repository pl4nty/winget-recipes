// Not every release has a Windows installer.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'cake-tech',
			repo: 'cake_wallet',
			sortByVersion: true,
			assetRegex: /^Cake_Wallet_.*Windows.*\.exe$/i,
		});

		return { version: release.version, data: { release } };
	},
	urls: ({ data: { release } }) =>
		release.urls().map((url) => ({ url, overrides: { Architecture: 'x64' as const } })),
});
