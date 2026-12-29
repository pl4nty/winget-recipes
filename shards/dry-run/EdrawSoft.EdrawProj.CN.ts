export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.edrawsoft.cn/download/edrawproject/',
		regex: /(?<link>https?:[^"'\s<>]*?edrawproj_cn_[\d._-]+_full\d+\.exe)/i,
	},
	urls: ['{captures.link}'],
});
