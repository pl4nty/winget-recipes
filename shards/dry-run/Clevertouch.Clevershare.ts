export default defineShard({
	strategy: async () => {
		const url =
			'https://www.clevertouch.com/us/products/clever-software-solutions/clevershare/clevershare2g';
		const page = await Anthelion.ky(url).text();
		const links = [/href="([^"]*\.msi)"/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
