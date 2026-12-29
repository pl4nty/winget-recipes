export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.creallo.com/CrealloAtlas-Setup-latest.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.creallo.com/CrealloAtlas-Setup-latest.exe',
		header: 'etag',
	},
});
