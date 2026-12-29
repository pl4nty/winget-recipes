export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://nikke-en.com/nikkeminiloader.exe'],
	state: {
		source: 'response-header',
		url: 'https://nikke-en.com/nikkeminiloader.exe',
		header: 'etag',
	},
	replace: true,
});
