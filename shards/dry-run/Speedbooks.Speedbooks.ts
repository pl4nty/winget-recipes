export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.speedbooks.nl/kennisbank/speedbooks-downloaden',
		regex: /(?<link>[^"'\s<>]*?speedbookssetup\.msi)/i,
	},
	urls: ['https://www.speedbooks.nl{captures.link}'],
});
