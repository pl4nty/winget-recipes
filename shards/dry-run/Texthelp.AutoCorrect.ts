export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://academy.everway.com/autocorrect-dsa/installation/',
		regex: /(?<link>https?:[^"'\s<>]*?AutoCorrect\+Installer\.exe)/i,
	},
	urls: ['{captures.link}'],
});
