export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.edrawsoft.cn/download-edrawmax.html',
		regex: /(?<link>https?:[^"'\s<>]*?edraw-max_cn_64bit_[\d._-]+_full\d+\.exe)/i,
	},
	urls: ['{captures.link}'],
});
