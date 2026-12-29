export default defineShard({
	strategy: async () => {
		const site = 'https://www.synaptics.com';
		const page = await Anthelion.ky(
			`${site}/products/displaylink-graphics/downloads/corporate`,
		).text();
		const {
			groups: [path],
		} = Anthelion.match(page, /href="(\/products\/[^"]*hot-desking[^"]*filetype=msi)"/);
		const {
			groups: [file],
		} = Anthelion.match(
			await Anthelion.ky(`${site}${path}`).text(),
			/href="([^"]+)"[^>]*\sdownload[\s>=]/,
		);

		return {
			version: path,
			data: { links: [new URL(file.replace(/exe/g, 'msi').replace(/EXE/g, 'MSI'), site).href] },
		};
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
