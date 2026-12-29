export default defineShard({
	strategy: async () => {
		const url = 'https://www.rarewares.org/files/ogg/';
		const page = await Anthelion.ky(url).text();
		const links = [
			/([^"'\s<>]*?oggenc[\d._-]+-x64\.zip)/i,
			/([^"'\s<>]*?oggenc[\d._-]+-generic\.zip)/i,
		].map((regex) => new URL(Anthelion.match(page, regex).groups[0], url).href);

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
