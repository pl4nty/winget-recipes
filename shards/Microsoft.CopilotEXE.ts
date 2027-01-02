// The setup program always installs the newest stable build, which only Microsoft's update list names.
export default defineShard({
	strategy: async () => {
		const products = await Anthelion.ky('https://edgeupdates.microsoft.com/api/copilot').json<
			Array<{ Product: string; Releases: Array<{ Platform: string; ProductVersion: string }> }>
		>();
		const [version] = (products.find(({ Product }) => Product === 'Stable')?.Releases ?? [])
			.filter(({ Platform }) => Platform === 'Windows')
			.map(({ ProductVersion }) => ProductVersion)
			.sort((a, b) => Anthelion.compareVersions(b, a));
		if (!version) throw new Error('No Windows release in Stable');

		return { version };
	},
	urls: ['https://msedgesetup.microsoft.com/latest/Microsoft%20Copilot%20Installer.exe'],
});
