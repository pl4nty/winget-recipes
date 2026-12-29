export default defineShard({
	strategy: async () => {
		const url = 'https://archive.mozilla.org/pub/utilities/crashfirefox-intentionally/';
		const page = await Anthelion.ky(url).text();
		const links = [/([^"'\s<>]*?crashfirefox64\.exe)/i, /([^"'\s<>]*?crashfirefox\.exe)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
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
