export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.foxmail.com/win/en/',
		regex: /(?<link>https?:[^"'\s<>]*?download)/i,
	},
	urls: ['{captures.link}'],
});
