export default defineShard({
	strategy: async () => {
		const url = 'https://www.elektronicznypodpis.pl/en/applications-and-drivers';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [/([^"'\s<>]*?Szafir_[\d._-]+_b\d+_jre\d+\.exe)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'product',
	},
	urls: ({ data: { links } }) => links,
});
