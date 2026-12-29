export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://sigview.com/sigview_setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://sigview.com/sigview_setup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://sigview.com/version-history.htm',
	},
});
