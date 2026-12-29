export default defineShard({
	strategy: async () => {
		const url = 'https://devblogs.microsoft.com/pix/download/';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [
			/([^"'\s<>]*?PIX-[\d._-]+-Installer-x64\.exe)/i,
			/([^"'\s<>]*?PIX-[\d._-]+-Installer-ARM64\.exe)/i,
		].map((regex) => new URL(Anthelion.match(page, regex).groups[0], url).href);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /PIX-(\d+(?:\.\d+)+)-/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
