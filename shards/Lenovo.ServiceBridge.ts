export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.lenovo.com/lsbv5/LSBSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.lenovo.com/lsbv5/LSBSetup.exe',
		header: 'etag',
	},
	replace: true,
});
