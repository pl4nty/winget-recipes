export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://xiaoyi.huawei.com/work/').text();
		const {
			groups: [feed],
		} = Anthelion.match(
			page.replaceAll('\\u002F', '/'),
			/xyWorkClientDownloadJsonUrl":"(https:[^"]+)"/,
		);
		const { version, win } = await Anthelion.ky(feed).json<{
			version: string;
			win: { url: string };
		}>();

		return { version, data: { links: [win.url.split('?')[0]!] } };
	},
	urls: ({ data: { links } }) => links,
});
