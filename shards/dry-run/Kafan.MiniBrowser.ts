export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://browser.kfsafe.cn/',
		regex: /(?<link>https?:[^"'\s<>]*?MiniBrowserSetup\.exe)/i,
	},
	urls: ['{captures.link}'],
});
