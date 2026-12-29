export default defineShard({
	strategy: async () => {
		const { latestVersion } = await Anthelion.ky(
			'https://releases.threema.ch/desktop/latest-version-work-windows.json',
		).json<{ latestVersion: { version: string } }>();

		return {
			version: latestVersion.version,
			data: {
				links: [
					`https://releases.threema.ch/desktop/${latestVersion.version}/threema-onprem-desktop-v${latestVersion.version}-windows-x64.msix`,
				],
			},
		};
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
