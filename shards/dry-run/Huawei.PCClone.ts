export default defineShard({
	strategy: async () => {
		const url = 'https://consumer.huawei.com/cn/support/pc-clone/';
		const page = await Anthelion.ky(url).text();
		const links = [/href="([^"]*servlet\/download\/public\?contextNo=[^"]*)"/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links.map((url) => ({ url, overrides: { Architecture: 'x64' } })),
});
