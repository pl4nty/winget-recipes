export default defineShard({
	strategy: async () => {
		const links = await Promise.all(
			['https://api.twingate.com/download/windows?installer=msi'].map(async (url) => {
				const response = await fetch(url, { redirect: 'manual' });
				const location = response.headers.get('location');
				if (!location) throw new Error(`No redirect from ${url}`);
				return new URL(location, url).href;
			}),
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
