export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.raimersoft.com/downloads/radiomaximus_setup_x32.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.raimersoft.com/downloads/radiomaximus_setup_x32.exe',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.raimersoft.com/php/radiomaximus_release.php',
	},
	replace: true,
});
