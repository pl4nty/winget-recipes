export default defineShard({
	strategy: async () => {
		const url = 'https://gwc.eset.com/v1/product/4';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [/([^"'\s<>]*?eav_nt\d+\.exe)/i, /([^"'\s<>]*?eav_arm64\.exe)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'product',
	},
	urls: ({ data: { links } }) => links,
});
