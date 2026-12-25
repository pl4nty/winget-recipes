export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://stardock.cachefly.net/software/Fences/Fences5/Fences5_setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://stardock.cachefly.net/software/Fences/Fences5/Fences5_setup.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.stardock.com/products/fences/history',
	},
});
