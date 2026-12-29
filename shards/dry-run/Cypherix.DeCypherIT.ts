export default defineShard({
	strategy: async () => {
		const url = 'https://www.cypherix.com/decypherit/';
		const page = await Anthelion.ky(url).text();
		const links = [/([^"'\s<>]*?decypherit\.exe)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'file',
	},
	urls: ({ data: { links } }) => links,
});
