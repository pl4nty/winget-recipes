export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.gamani.com/download/MovieGear4.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.gamani.com/download/MovieGear4.exe',
		header: 'last-modified',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.gamani.com/gmgver.htm',
	},
});
