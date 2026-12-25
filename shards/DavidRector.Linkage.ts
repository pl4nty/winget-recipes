export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.rectorsquid.com/linkage.msi'],
	state: {
		source: 'response-header',
		url: 'https://www.rectorsquid.com/linkage.msi',
		header: 'content-length',
	},
	replace: true,
});
