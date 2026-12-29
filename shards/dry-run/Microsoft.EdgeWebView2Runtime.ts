export default defineShard({
	strategy: async () => {
		const links = await Promise.all(
			[
				'https://go.microsoft.com/fwlink/?linkid=2099617',
				'https://go.microsoft.com/fwlink/?linkid=2124701',
				'https://go.microsoft.com/fwlink/?linkid=2099616',
			].map(async (url) => {
				const response = await fetch(url, { redirect: 'manual' });
				const location = response.headers.get('location');
				if (!location) throw new Error(`No redirect from ${url}`);
				return new URL(location, url).href;
			}),
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
