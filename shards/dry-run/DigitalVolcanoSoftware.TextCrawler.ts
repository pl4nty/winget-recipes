export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.digitalvolcano.co.uk/download/TextCrawler_Setup.exe'],
});
