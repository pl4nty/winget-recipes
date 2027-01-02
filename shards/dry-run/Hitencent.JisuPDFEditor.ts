export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.jisupdfeditor.com/',
		regex: /(?<link>https?:[^"'\s<>]*?jisupdfeditor_setup_[\d._-]+\.exe)/i,
	},
	urls: ['{captures.link}'],
});
