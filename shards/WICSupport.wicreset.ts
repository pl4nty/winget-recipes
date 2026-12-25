export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.2manuals.com/WIC/wicreset.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.2manuals.com/WIC/wicreset.exe',
		header: 'etag',
	},
	replace: true,
});
