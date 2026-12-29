export default defineShard({
	strategy: async () => {
		const url = 'https://www.python.org/ftp/python/pymanager/';
		const page = await Anthelion.ky(url).text();
		const links = [
			/([^"'\s<>]*?python-manager-[\d._-]+\.msix)/i,
			/([^"'\s<>]*?python-manager-[\d._-]+\.msi)/i,
		].map((regex) => new URL(Anthelion.match(page, regex).groups[0], url).href);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'product',
	},
	urls: ({ data: { links } }) => links,
});
