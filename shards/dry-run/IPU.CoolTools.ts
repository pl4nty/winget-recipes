export default defineShard({
	strategy: async () => {
		const url = 'https://www.ipu.dk/refrigeration-software/cool-tools';
		const page = await Anthelion.ky(url).text();
		const links = [/href="(https:[^"]*\.exe)"[^>]*>Download CoolTools/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links.map((url) => ({ url, overrides: { Architecture: 'x64' } })),
});
