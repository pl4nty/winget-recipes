export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.ahnenblatt.de/downloads/absetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.ahnenblatt.de/downloads/absetup.exe',
		header: 'last-modified',
	},
	replace: true,
});
