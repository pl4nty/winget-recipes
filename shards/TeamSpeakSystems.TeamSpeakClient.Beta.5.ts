export default defineShard({
	strategy: async () => {
		const url = 'https://www.teamspeak.com/en/downloads';
		const page = await Anthelion.ky(url).text();
		const links = [/([^"'\s<>]*?teamspeak-client\.msi)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0], url).href,
		);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /\/(\d+(?:\.\d+)+)-/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
