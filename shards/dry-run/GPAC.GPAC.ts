export default defineShard({
	strategy: async () => {
		const url = 'https://gpac.io/downloads/gpac-nightly-builds/';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [
			/([^"'\s<>]*?gpac-[\d._-]+-rev\d+-ga\d+cbfff-master-win32\.exe)/i,
			/([^"'\s<>]*?gpac-[\d._-]+-rev\d+-ga\d+cbfff-master-x64\.exe)/i,
		].map((regex) => new URL(Anthelion.match(page, regex).groups[0], url).href);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /gpac-(\d+(?:\.\d+)+)-/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
