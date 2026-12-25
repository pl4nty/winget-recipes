export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['http://bradsoft.com/download/FeedDemonInstall45.exe'],
	state: {
		source: 'response-header',
		url: 'http://bradsoft.com/download/FeedDemonInstall45.exe',
		header: 'etag',
	},
	replace: true,
});
