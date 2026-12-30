export default defineShard({
	strategy: async () => {
		const url = 'https://www.docker.com/products/docker-desktop/';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [/([^"'\s<>]*?Docker%\d+Desktop%\d+Installer\.exe[^"'\s<>]*)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'product',
	},
	urls: ({ data: { links } }) => links,
	state: {
		source: 'value',
		value: '{version}',
	},
});
