export default defineShard({
	strategy: async () => {
		// The list has one page per release; the page number goes up with each release.
		const list = 'https://www.synaptics.com/products/displaylink-graphics/downloads/corporate';
		const newest = [
			...(await Anthelion.ky(list).text()).matchAll(
				/href="([^"]*-windows-msiinf-(\d+)\?filetype=msi)"/g,
			),
		]
			.sort((a, b) => Number(b[2]) - Number(a[2]))
			.at(0);
		if (!newest) throw new Error(`No download page in ${list}`);
		const page = new URL(newest[1]!, list).href;
		const {
			groups: [link],
		} = Anthelion.match(
			(await Anthelion.ky(page).text()).replaceAll('\\/', '/'),
			/([^"'\s<>]*DisplayLink[^"'\s<>]*-MSI\.zip)/i,
		);

		return { version: link, data: { url: new URL(link, page).href } };
	},
	version: { source: 'display' },
	urls: ({ data: { url } }) => [url],
});
