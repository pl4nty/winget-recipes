export default defineShard({
	strategy: async () => {
		const url =
			'https://www.feishu.cn/hc/zh-CN/articles/360049067543-%E4%BD%BF%E7%94%A8-msi-%E6%96%87%E4%BB%B6%E6%89%B9%E9%87%8F%E9%83%A8%E7%BD%B2%E9%A3%9E%E4%B9%A6%E5%AE%A2%E6%88%B7%E7%AB%AF';
		const page = (await Anthelion.ky(url).text()).replaceAll('\\/', '/');
		const links = [
			/([^"'\s<>]*?Feishu-win32_ia32-[\d._-]+-signed\.msi)/i,
			/([^"'\s<>]*?Feishu-win32_x64-[\d._-]+-signed\.msi)/i,
		].map((regex) => new URL(Anthelion.match(page, regex).groups[0], url).href);

		return { version: links[0]!, data: { links } };
	},
	version: {
		source: 'display',
	},
	urls: ({ data: { links } }) => links,
});
