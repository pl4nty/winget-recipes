export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://apps.docman.com/',
		regex: /(?<link>https?:[^"'\s<>]*?DocmanDesktopServices\.exe)/i,
	},
	urls: ['{captures.link}'],
});
