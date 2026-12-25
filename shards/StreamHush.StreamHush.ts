export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.streamhush.com/download/StreamHush-Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.streamhush.com/download/StreamHush-Setup.exe',
		header: 'etag',
	},
	replace: true,
});
