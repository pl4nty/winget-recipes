export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky(
			'https://close.mtlab.meitu.com/api/v1/client/latest?version=5.9.2&system=1',
		).json<{ data: { version: string; extension: string } }>();
		const { url } = JSON.parse(data.extension) as { url: string };

		return { version: data.version, data: { links: [url] } };
	},
	urls: ({ data: { links } }) => links,
});
