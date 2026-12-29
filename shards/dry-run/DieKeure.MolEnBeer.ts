export default defineShard({
	strategy: async () => {
		const url = 'https://molenbeer-launcher.diekeure.be/launcher/index.html';
		const page = await Anthelion.ky(url).text();
		const links = [/([^"'\s<>]*?MolEnBeer\.msi)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'display',
	},
	urls: ({ data: { links } }) => links,
});
