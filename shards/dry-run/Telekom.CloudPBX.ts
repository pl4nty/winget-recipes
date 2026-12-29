export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky(
			'https://cpbx-hilfe.deutschland-lan.de/de/direkthilfe/hilfe-downloads/downloads',
		).text();
		const {
			groups: [link],
		} = Anthelion.match(page, /href="([^"]*cloud-pbx[^"]*msi[^"]*)"/);

		return {
			version: link,
			data: { links: [new URL(link, 'https://cpbx-hilfe.deutschland-lan.de').href] },
		};
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
