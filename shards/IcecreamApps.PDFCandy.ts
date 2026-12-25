export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloadc.icecreamapps.com/pdfcandy_setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://downloadc.icecreamapps.com/pdfcandy_setup.exe',
		header: 'last-modified',
	},
	replace: true,
});
