export default defineShard({
	strategy: async () => {
		const newest = async (app: string) =>
			(
				await Anthelion.ky(`https://broth.itch.zone/${app}/windows-amd64/versions`).json<{
					versions: string[];
				}>()
			).versions[0]!;

		return {
			version: await newest('itch'),
			data: {
				links: [
					`https://broth.itch.zone/install-itch/windows-amd64/${await newest('install-itch')}/archive/default`,
				],
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
