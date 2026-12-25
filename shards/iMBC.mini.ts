export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://img.imbc.com/mini/install/Win/MBC%20mini%20Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://img.imbc.com/mini/install/Win/MBC%20mini%20Setup.exe',
		header: 'etag',
	},
	replace: true,
});
