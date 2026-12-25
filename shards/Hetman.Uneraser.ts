export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://hetmanrecovery.com/download/hetman_uneraser.exe'],
	state: {
		source: 'response-header',
		url: 'https://hetmanrecovery.com/download/hetman_uneraser.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://hetmanrecovery.com/hetman_uneraser_version_history.htm',
	},
	replace: true,
});
