export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.raimersoft.com/downloads/radioveritas_setup_x64.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.raimersoft.com/downloads/radioveritas_setup_x64.exe',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.raimersoft.com/php/radioveritas_release.php',
	},
});
