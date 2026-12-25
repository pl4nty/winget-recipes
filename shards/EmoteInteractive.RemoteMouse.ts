export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.remotemouse.net/downloads/RemoteMouse.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.remotemouse.net/downloads/RemoteMouse.exe',
		header: 'etag',
	},
	replace: true,
});
