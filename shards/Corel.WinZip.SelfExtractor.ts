export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://download.winzip.com/wzipse40.msi'],
	state: {
		source: 'response-header',
		url: 'https://download.winzip.com/wzipse40.msi',
		header: 'etag',
	},
	replace: true,
});
