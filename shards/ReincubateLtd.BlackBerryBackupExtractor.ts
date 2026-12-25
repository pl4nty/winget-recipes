export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://releases.reincubate.com/bbbe-latest.exe'],
	state: {
		source: 'response-header',
		url: 'https://releases.reincubate.com/bbbe-latest.exe',
		header: 'etag',
	},
	replace: true,
});
