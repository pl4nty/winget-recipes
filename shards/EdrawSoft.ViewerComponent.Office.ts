export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.edrawsoft.com/download/EDOfficeSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.edrawsoft.com/download/EDOfficeSetup.exe',
		header: 'last-modified',
	},
	replace: true,
});
