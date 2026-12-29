export default defineShard({
	strategy: async () => {
		const url = 'https://cloud.r-project.org/bin/windows/Rtools/rtools44/rtools.html';
		const page = await Anthelion.ky(url).text();
		const links = [
			/([^"'\s<>]*?rtools[\d._-]+\.exe)/i,
			/([^"'\s<>]*?rtools\d+-aarch64-[\d._-]+\.exe)/i,
		].map((regex) => new URL(Anthelion.match(page, regex).groups[0], url).href);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'product',
	},
	urls: ({ data: { links } }) => links,
});
