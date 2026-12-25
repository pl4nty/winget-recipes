export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.lsoft.net/PartManFree-Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.lsoft.net/PartManFree-Setup.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.lsoft.net/partition-manager/whats-new',
	},
});
