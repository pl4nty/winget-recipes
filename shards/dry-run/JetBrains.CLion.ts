export default defineShard({
	strategy: async () => {
		const {
			CL: [release],
		} = await Anthelion.ky(
			'https://data.services.jetbrains.com/products/releases?code=CL&latest=true&type=release',
		).json<
			Record<string, Array<{ version: string; downloads: Record<string, { link: string }> }>>
		>();
		const { version, downloads } = release!;

		return { version, data: { links: [downloads.windows!.link, downloads.windowsARM64!.link] } };
	},
	urls: ({ data: { links } }) => links,
});
