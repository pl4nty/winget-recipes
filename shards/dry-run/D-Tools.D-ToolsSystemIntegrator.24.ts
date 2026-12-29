export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://docs.d-tools.com/articles/9229566-si-download-links',
		regex: /(?<link>https?:[^"'\s<>]*?\/v24\/SIClient\.exe)/i,
	},
	urls: ['{captures.link}'],
});
