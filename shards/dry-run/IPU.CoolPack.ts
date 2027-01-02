export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://www.ipu.dk/refrigeration-software/coolpack').text();
		const {
			groups: [link, version],
		} = Anthelion.match(page, /href="(https:[^"]*\.exe)"[^>]*>Download CoolPack v(\d+\.\d+\.\d+)/);

		return { version: version.replace(/\.(\d+)$/, '$1'), data: { links: [link] } };
	},
	urls: ({ data: { links } }) => links,
});
