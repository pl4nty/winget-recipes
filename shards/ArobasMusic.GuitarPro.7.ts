export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.guitar-pro.com/gp7/stable/guitar-pro-7-setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://downloads.guitar-pro.com/gp7/stable/guitar-pro-7-setup.exe',
		header: 'etag',
	},
	replace: true,
});
