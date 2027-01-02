export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://haali.net/winutils/lswitch.exe'],
	state: {
		source: 'response-header',
		url: 'https://haali.net/winutils/lswitch.exe',
		header: 'etag',
	},
	replace: true,
});
