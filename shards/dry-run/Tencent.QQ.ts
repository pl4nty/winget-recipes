export default defineShard({
	strategy: async () => {
		const url = 'https://cdn-go.cn/qq-web/im.qq.com_new/latest/rainbow/windowsConfig.js';
		const page = await Anthelion.ky(url).text();
		const links = [/(https:[^"]+\/QQ\d+(?:\.\d+)+\.exe)/i].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);
		const {
			groups: [version],
		} = Anthelion.match(decodeURIComponent(links[0]!), /QQ(\d+(?:\.\d+){3})\.exe/i);

		return { version, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
