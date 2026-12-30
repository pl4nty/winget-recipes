export default defineShard({
	strategy: async () => {
		const url = 'https://filedn.eu/l6hrQdIONMfS36XFW6FwzhS/';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [/([^"'\s<>]*?xmlblueprint-[\d._-]+\.exe)/i].map(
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
	releaseNotes: {
		releaseNotesUrl: 'https://www.xmlblueprint.com/what-is-new.htm',
	},
});
