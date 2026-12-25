export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.aignes.com/download/dlsetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.aignes.com/download/dlsetup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.aignes.com/deadlink.htm',
	},
	replace: true,
});
