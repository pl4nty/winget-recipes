export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://static.keet.io/downloads/latest/',
		regex: /(?<link>[^"'\s<>]*?Keet\.msix)/i,
	},
	urls: ['https://static.keet.io/downloads/latest/{captures.link}'],
});
