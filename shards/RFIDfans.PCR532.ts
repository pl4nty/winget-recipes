export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['http://120.24.245.232/app/pcr532.exe'],
	state: {
		source: 'response-header',
		url: 'http://120.24.245.232/app/pcr532.exe',
		header: 'etag',
	},
	replace: true,
});
