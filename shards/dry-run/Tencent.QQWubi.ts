export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://qq.pinyin.cn/wubi/').text();
		const {
			groups: [version],
		} = Anthelion.match(page, /版本：([\d.]+)/);

		return { version, data: { links: [`https://ime.sogoucdn.com/QQWubi_Setup_${version}.exe`] } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
