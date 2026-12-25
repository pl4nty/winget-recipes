export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://extractnow.com/extractnow.exe'],
	state: {
		source: 'response-header',
		url: 'https://extractnow.com/extractnow.exe',
		header: 'etag',
	},
	replace: true,
});
