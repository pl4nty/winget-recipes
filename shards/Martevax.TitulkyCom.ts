export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.titulky.com/program/download/setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.titulky.com/program/download/setup.exe',
		header: 'last-modified',
	},
	replace: true,
});
