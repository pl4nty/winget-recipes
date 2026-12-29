export default defineShard({
	strategy: async () => {
		const major = '2022';
		const query = `query { getUnityReleases(stream: [SUPPORTED, TECH, LTS], platform: WINDOWS, architecture: [X86_64, ARM64], version: "${major}") { edges { node { version downloads { ... on UnityReleaseHubDownload { url } } } } } }`;
		const { data } = await Anthelion.ky
			.post('https://live-platform-api.prd.ld.unity3d.com/graphql', { json: { query } })
			.json<{
				data: {
					getUnityReleases: {
						edges: Array<{ node: { version: string; downloads: Array<{ url: string }> } }>;
					};
				};
			}>();
		const [{ version, downloads }] = data.getUnityReleases.edges
			.map(({ node }) => node)
			.sort((a, b) => b.version.localeCompare(a.version, 'en', { numeric: true })) as [
			{ version: string; downloads: Array<{ url: string }> },
		];

		return { version, data: { links: downloads.map(({ url }) => url) } };
	},
	urls: ({ data: { links } }) => links,
});
