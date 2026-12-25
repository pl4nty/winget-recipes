export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.fernandozamboni.com/DiarioAcessivel-Setup-latest.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.fernandozamboni.com/DiarioAcessivel-Setup-latest.exe',
		header: 'last-modified',
	},
	replace: true,
});
