export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['http://findandmount.com/fnmsetup.exe'],
	state: {
		source: 'response-header',
		url: 'http://findandmount.com/fnmsetup.exe',
		header: 'etag',
	},
	replace: true,
});
