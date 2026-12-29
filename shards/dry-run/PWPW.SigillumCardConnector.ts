export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://sigillum.pl/pliki',
		regex: /(?<link>[^"'\s<>]*?Sigillumcardconnectorinstaller\.msi)/i,
	},
	urls: ['https://sigillum.pl{captures.link}'],
});
