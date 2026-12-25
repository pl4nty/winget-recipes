export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.comfortsoftware.com/download/ComfortOSKSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.comfortsoftware.com/download/ComfortOSKSetup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.comfortsoftware.com/on-screen-keyboard/version-history/',
	},
	replace: true,
});
