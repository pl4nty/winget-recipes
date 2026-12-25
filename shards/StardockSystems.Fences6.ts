export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://stardock.cachefly.net/software/Fences/Fences6/Fences6_setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://stardock.cachefly.net/software/Fences/Fences6/Fences6_setup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.stardock.com/products/fences/history',
	},
});
