export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://shuitunapp.com/',
		regex: /(?<link>https?:[^"'\s<>]*?shuitunapp\.exe)/i,
	},
	urls: ['{captures.link}'],
});
