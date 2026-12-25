export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://nibblenerds.com/static/viewpoint_setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://nibblenerds.com/static/viewpoint_setup.exe',
		header: 'etag',
	},
	replace: true,
});
