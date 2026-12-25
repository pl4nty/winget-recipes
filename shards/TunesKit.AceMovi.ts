export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://acemovi.tuneskit.com/download/AceMovi.exe'],
	state: {
		source: 'response-header',
		url: 'https://acemovi.tuneskit.com/download/AceMovi.exe',
		header: 'last-modified',
	},
	replace: true,
});
