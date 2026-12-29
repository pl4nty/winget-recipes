export default defineShard({
	strategy: async () => {
		const url = 'https://fineprint.com/';
		const page = await Anthelion.ky(url).text();
		const links = [/href="([^"]*\/fp\d+\.exe)"/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);
		const {
			groups: [major, minor],
		} = Anthelion.match(decodeURIComponent(links[0]!), /fp(\d+)(\d\d)\.exe/i);

		return { version: `${major}.${minor}`, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
