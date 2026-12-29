export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://poe.com/pages/get-poe',
		regex: /(?<link>https?:[^"'\s<>]*?PoeSetup\.exe)/i,
	},
	urls: ['{captures.link}'],
});
