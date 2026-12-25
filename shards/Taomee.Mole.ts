export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://dl.61.com/mole/Mole.exe'],
	state: {
		source: 'response-header',
		url: 'https://dl.61.com/mole/Mole.exe',
		header: 'etag',
	},
	replace: true,
});
