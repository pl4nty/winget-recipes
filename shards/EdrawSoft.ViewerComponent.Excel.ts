export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.edrawsoft.com/download/EDExcelSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.edrawsoft.com/download/EDExcelSetup.exe',
		header: 'last-modified',
	},
	replace: true,
});
