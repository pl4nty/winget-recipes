export default defineShard({
	strategy: async () => {
		const url = 'https://y.qq.com/download/download.html';
		const page = await Anthelion.ky(url).text();
		const links = [/([^"'\s<>]*?file_redirect\.fcg[^"'\s<>]*)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'product',
	},
	urls: ({ data: { links } }) => links,
});
