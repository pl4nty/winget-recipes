export default defineShard({
	strategy: async () => {
		const url = 'https://www.mindgenius.com/download/';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [/([^"'\s<>]*?MindGeniusAI\.exe)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'file',
	},
	urls: ({ data: { links } }) => links,
});
