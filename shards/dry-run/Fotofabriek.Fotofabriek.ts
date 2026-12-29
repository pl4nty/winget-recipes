export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.fotofabriek.nl/software-download/',
		regex: /">Versie\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://fotofabriek.desktop-publisher.com/PublisherSetup_fotofabriek_NL.exe'],
});
