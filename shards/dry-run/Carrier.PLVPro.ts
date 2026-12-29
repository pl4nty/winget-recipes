export default defineShard({
	strategy: async () => {
		const url =
			'https://www.carrier.com/us/en/commercial/software/hvac-system-design/software-downloads/';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [/([^"'\s<>]*?ECAT-PLV\d+\.EXE)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'product',
	},
	urls: ({ data: { links } }) => links,
});
