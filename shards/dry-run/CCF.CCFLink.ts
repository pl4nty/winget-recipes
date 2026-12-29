export default defineShard({
	strategy: async () => {
		const url = 'https://www.ccf.org.cn/CCFLink/';
		const page = await Anthelion.ky(url).text();
		const links = [/href="([^"]*CCFLink_v[\d.]+\.exe)"/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
