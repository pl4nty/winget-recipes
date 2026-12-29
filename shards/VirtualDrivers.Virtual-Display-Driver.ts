// Newer releases can ship without the VDD Control zip.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'VirtualDrivers',
			repo: 'Virtual-Display-Driver',
			sortByVersion: true,
			assetRegex: /^VDD\.Control\.[\d.]+\.zip$/i,
		});

		return { version: release.version, data: { release } };
	},
	urls: ({ data: { release } }) =>
		release.urls().map((url) => ({
			url,
			overrides: { Architecture: 'neutral' as const },
			nestedInstallerMatches: ['VDD Control.exe'],
		})),
});
