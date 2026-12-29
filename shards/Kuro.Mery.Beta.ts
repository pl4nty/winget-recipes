export default defineShard({
	strategy: async () => {
		const url = 'https://www.haijin-boys.com/software/mery/mery-3-8-10';
		const page = await Anthelion.ky(url).text();
		const links = [
			/([^"'\s<>]*?MerySetup-[\d._-]+\.exe)/i,
			/([^"'\s<>]*?MerySetup-x64-[\d._-]+\.exe)/i,
		].map((regex) => new URL(Anthelion.match(page, regex).groups[0], url).href);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /MerySetup-(\d+(?:\.\d+)+)/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
