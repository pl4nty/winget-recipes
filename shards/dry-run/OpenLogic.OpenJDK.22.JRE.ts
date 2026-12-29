export default defineShard({
	strategy: async () => {
		const url = 'https://www.openlogic.com/openjdk-downloads';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [/([^"'\s<>]*?openlogic-openjdk-jre-[\d._-]+\+\d+-windows-x64\.msi)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'display',
	},
	urls: ({ data: { links } }) => links,
});
