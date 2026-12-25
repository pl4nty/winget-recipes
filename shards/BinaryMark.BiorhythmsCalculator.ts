export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.binarymark.com/packages/pid0060300t.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.binarymark.com/packages/pid0060300t.exe',
		header: 'etag',
	},
	replace: true,
});
