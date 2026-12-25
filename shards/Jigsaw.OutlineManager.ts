export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://s3.amazonaws.com/outline-releases/manager/windows/stable/Outline-Manager.exe'],
	state: {
		source: 'response-header',
		url: 'https://s3.amazonaws.com/outline-releases/manager/windows/stable/Outline-Manager.exe',
		header: 'etag',
	},
});
