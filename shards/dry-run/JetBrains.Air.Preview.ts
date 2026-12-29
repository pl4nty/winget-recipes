export default defineShard({
	strategy: async () => {
		const {
			AIR: [release],
		} = await Anthelion.ky(
			'https://data.services.jetbrains.com/products/releases?code=AIR&latest=true&type=preview',
		).json<Record<string, Array<{ build: string; downloads: Record<string, { link: string }> }>>>();
		const { build, downloads } = release!;

		return {
			version: build,
			data: { links: [downloads.windows_msix_x64!.link, downloads.windows_msix_aarch64!.link] },
		};
	},
	urls: ({ data: { links } }) => links,
});
