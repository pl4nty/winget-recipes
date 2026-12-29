export default defineShard({
	strategy: async () => {
		const url = 'https://www.privateinternetaccess.com/pages/changelog';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [
			/([^"'\s<>]*?pia-windows-x64-[\d._-]+\.exe)/i,
			/([^"'\s<>]*?pia-windows-arm64-[\d._-]+\.exe)/i,
		].map((regex) => new URL(Anthelion.match(page, regex).groups[0], url).href);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'product',
	},
	urls: ({ data: { links } }) => links,
});
