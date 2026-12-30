export default defineShard({
	strategy: async () => {
		const installers = await Anthelion.ky(
			'https://support.freedomscientific.com/Downloads/OfflineInstallers/GetInstallers?product=Fusion&version=19&language=mul&releaseType=Offline',
		).json<Array<{ InstallerPlatform: string; InstallerLocationHTTP: string }>>();
		const links = ['64-bit', 'ARM64'].map(
			(platform) =>
				installers.find(({ InstallerPlatform }) => InstallerPlatform === platform)!
					.InstallerLocationHTTP,
		);
		const {
			groups: [version],
		} = Anthelion.match(links[0], /(\d+(?:\.\d+){3,})/);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
