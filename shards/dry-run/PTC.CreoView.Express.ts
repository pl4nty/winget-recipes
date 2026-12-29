export default defineShard({
	strategy: async () => {
		const url = 'https://www.ptc.com/en/products/creo/ptc-product-view/extension-express-download';
		const page = await Anthelion.ky(url).text();
		const links = [/<primary-to-action[^>]*text="Download"[^>]*url="(https:[^"?]+)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
