// Each channel lists its Windows builds with the version and the address of the MSI.
const edge = (channel: string) =>
	defineShard({
		strategy: async () => {
			const products = await Anthelion.ky('https://edgeupdates.microsoft.com/api/products').json<
				Array<{
					Product: string;
					Releases: Array<{
						Architecture: string;
						Artifacts: Array<{ ArtifactName: string; Location: string }>;
						Platform: string;
						ProductVersion: string;
					}>;
				}>
			>();
			const releases = products
				.find(({ Product }) => Product === channel)
				?.Releases.filter(({ Platform }) => Platform === 'Windows');
			const [version] = (releases ?? [])
				.map(({ ProductVersion }) => ProductVersion)
				.sort((a, b) => Anthelion.compareVersions(b, a));
			if (!releases || !version) throw new Error(`No Windows release in ${channel}`);
			const links = releases
				.filter(({ ProductVersion }) => ProductVersion === version)
				.flatMap(({ Artifacts }) => Artifacts)
				.filter(({ ArtifactName }) => ArtifactName === 'msi')
				.map(({ Location }) => Location);

			return { version, data: { links } };
		},
		urls: ({ data: { links } }) => links,
	});

export default {
	'Microsoft.Edge': edge('Stable'),
	'Microsoft.Edge.Beta': edge('Beta'),
	'Microsoft.Edge.Dev': edge('Dev'),
};
