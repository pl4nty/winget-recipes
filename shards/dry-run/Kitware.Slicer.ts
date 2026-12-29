export default defineShard({
	strategy: async () => {
		const { version, download_url } = await Anthelion.ky(
			'https://download.slicer.org/find?os=win&stability=release',
		).json<{ version: string; download_url: string }>();

		return {
			version,
			data: { links: [new URL(download_url, 'https://download.slicer.org').href] },
		};
	},
	urls: ({ data: { links } }) => links,
});
