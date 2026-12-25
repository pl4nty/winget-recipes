export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.checkmal.com/download/appcheckv3.0/AppCheckSetup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.checkmal.com/download/appcheckv3.0/AppCheckSetup.exe',
		header: 'etag',
	},
	replace: true,
});
