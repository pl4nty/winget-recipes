export default defineShard({
	strategy: async () => {
		const links = await Promise.all(
			['https://www.uaudio.com/apps/uaconnect/win/installer'].map(async (url) => {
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
