export default defineShard({
	strategy: async () => {
		const url = 'https://www.viewsonic.com/global/products/lcd/ViewSonic%20Display%20Portal';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [/([^"'\s<>]*?Display_Portal_win\.zip)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'product',
	},
	urls: ({ data: { links } }) => links,
});
