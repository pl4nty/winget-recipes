export default defineShard({
	strategy: async () => {
		const url = 'https://cdn-go.cn/qq-web/im.qq.com_new/latest/rainbow/windowsConfig.js';
		const page = await Anthelion.ky(url).text();
		const links = [
			/(https:[^"]+\/QQ_?[\d._]+_x86_\d+\.exe)/i,
			/(https:[^"]+\/QQ_?[\d._]+_x64_\d+\.exe)/i,
			/(https:[^"]+\/QQ_?[\d._]+_arm64_\d+\.exe)/i,
		].map(
			(regex) => new URL(Anthelion.match(page, regex).groups[0].replaceAll('&amp;', '&'), url).href,
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
