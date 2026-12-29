export default defineShard({
	strategy: async () => {
		const url = 'https://www.cross-plus-a.com/balabolka.htm';
		const page = await Anthelion.ky(url).text();
		const links = [/([^"'\s<>]*?balabolka\.zip)/i, /([^"'\s<>]*?balabolka_portable\.zip)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'product',
	},
	urls: ({ data: { links } }) => links,
});
