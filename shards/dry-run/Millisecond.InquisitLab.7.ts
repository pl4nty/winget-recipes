export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.millisecond.com/download',
		regex: /(?<link>https?:[^"'\s<>]*?Inquisit_\d+\.exe)/i,
	},
	urls: ['{captures.link}'],
});
