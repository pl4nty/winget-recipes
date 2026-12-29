export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://service.prowise.com/hc/en-gb/articles/4403331636881-Touch-Service-Tool-without-NFC',
		regex: /(?<link>https?:[^"'\s<>]*?TouchServiceTool\.exe)/i,
	},
	urls: ['{captures.link}'],
});
