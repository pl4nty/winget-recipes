export default defineShard({
	strategy: async () => {
		const url = 'https://www.savewizard.net/beta/';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [/([^"'\s<>]*?SWPS4MAX\.msi_\.zip)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'display',
	},
	urls: ({ data: { links } }) => links,
});
