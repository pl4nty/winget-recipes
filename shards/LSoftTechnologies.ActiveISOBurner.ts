export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.lsoft.net/IsoBurner-Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.lsoft.net/IsoBurner-Setup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.lsoft.net/',
	},
	replace: true,
});
