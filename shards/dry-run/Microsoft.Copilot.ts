// Microsoft lists the newest builds of the Copilot app per channel, with the address of each MSI.
export default defineShard({
	strategy: async () => {
		const products = await Anthelion.ky('https://edgeupdates.microsoft.com/api/copilot').json<
			Array<{
				Product: string;
				Releases: Array<{
					Artifacts: Array<{ ArtifactName: string; Location: string }>;
					Platform: string;
					ProductVersion: string;
				}>;
			}>
		>();
		const releases = products
			.find(({ Product }) => Product === 'Stable')
			?.Releases.filter(({ Platform }) => Platform === 'Windows');
		const [version] = (releases ?? [])
			.map(({ ProductVersion }) => ProductVersion)
			.sort((a, b) => Anthelion.compareVersions(b, a));
		if (!releases || !version) throw new Error('No Windows release in Stable');
		const links = releases
			.filter(({ ProductVersion }) => ProductVersion === version)
			.flatMap(({ Artifacts }) => Artifacts)
			.filter(({ ArtifactName }) => ArtifactName === 'msi')
			.map(({ Location }) => Location);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
