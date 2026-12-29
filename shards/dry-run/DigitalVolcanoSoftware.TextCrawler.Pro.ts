export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.digitalvolcano.co.uk/tcchangelog.html',
		regex: /\s*<strong>(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.digitalvolcano.co.uk/download/TextCrawlerPro_setup.exe'],
});
