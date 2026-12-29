export default defineShard({
	strategy: async () => {
		const links = await Promise.all(
			[
				'https://go.microsoft.com/fwlink/?linkid=2262634',
				'https://go.microsoft.com/fwlink/?linkid=2262633',
				'https://go.microsoft.com/fwlink/?linkid=2262635',
			].map(async (url) => {
				const response = await fetch(url, { redirect: 'manual' });
				const location = response.headers.get('location');
				if (!location) throw new Error(`No redirect from ${url}`);
				return new URL(location, url).href;
			}),
		);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /(\d+(?:\.\d+){2,})/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
