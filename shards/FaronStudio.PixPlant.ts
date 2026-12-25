export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.pixplant.com/download/PixPlant5-Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.pixplant.com/download/PixPlant5-Setup.exe',
		header: 'last-modified',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.pixplant.com/history.php',
	},
});
