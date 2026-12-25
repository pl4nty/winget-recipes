export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.lsoft.net/ZDeleteSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.lsoft.net/ZDeleteSetup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.lsoft.net/zdelete/',
	},
	replace: true,
});
