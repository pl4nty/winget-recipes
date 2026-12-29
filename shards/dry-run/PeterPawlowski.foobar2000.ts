export default defineShard({
	strategy: async () => {
		const url = 'https://www.foobar2000.org/windows';
		const page = await Anthelion.ky(url).text();
		const links = [
			/([^"'\s<>]*?foobar2000_v[\d._-]+\.exe)/i,
			/([^"'\s<>]*?foobar2000-x64_v[\d._-]+\.exe)/i,
			/([^"'\s<>]*?foobar2000-arm64ec_v[\d._-]+\.exe)/i,
		].map((regex) => new URL(Anthelion.match(page, regex).groups[0], url).href);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /_v(\d+(?:\.\d+)+)/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
