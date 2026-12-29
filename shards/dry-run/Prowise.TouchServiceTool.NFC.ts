export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://service.prowise.com/hc/en-gb/articles/4403331598225-Touch-Service-Tool-with-NFC',
		regex: /(?<link>https?:[^"'\s<>]*?TouchServiceTool_NFC\.exe)/i,
	},
	urls: ['{captures.link}'],
});
