export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cs18.movavi.com/dl/businessuite/MovaviBusinessSuiteSetup_x64.exe'],
	state: {
		source: 'response-header',
		url: 'https://cs18.movavi.com/dl/businessuite/MovaviBusinessSuiteSetup_x64.exe',
		header: 'etag',
	},
	replace: true,
});
