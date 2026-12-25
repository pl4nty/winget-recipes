export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.keyprank.com/kp/KeyPrank%20-%20SPACE.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.keyprank.com/kp/KeyPrank%20-%20SPACE.exe',
		header: 'etag',
	},
});
