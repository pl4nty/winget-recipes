export default defineShard({
	strategy: async () => {
		const url = 'https://pdf.wondershare.cn/download.html';
		const page = await Anthelion.ky(url).text();
		const links = [
			/([^"'\s<>]*?pdfelement_[\d._-]+_full\d+\.exe)/i,
			/([^"'\s<>]*?pdfelement_64bit_[\d._-]+_full\d+\.exe)/i,
		].map((regex) => new URL(Anthelion.match(page, regex).groups[0], url).href);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'product',
	},
	urls: ({ data: { links } }) => links,
});
