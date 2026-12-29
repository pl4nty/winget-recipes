export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.emeditor.com/blog/',
		regex: /(?<link>https?:[^"'\s<>]*?emed[\d._-]+\.msi)/i,
	},
	urls: ['{captures.link}'],
});
