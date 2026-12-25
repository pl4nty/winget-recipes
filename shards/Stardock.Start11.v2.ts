export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://stardock.cachefly.net/software/Start11/v2/Start11v2_Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://stardock.cachefly.net/software/Start11/v2/Start11v2_Setup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.stardock.com/products/start11/history',
	},
});
