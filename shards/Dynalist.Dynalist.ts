export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://dynalist.io/standalone/download?file=Dynalist%20Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://dynalist.io/standalone/download?file=Dynalist%20Setup.exe',
		header: 'last-modified',
	},
	replace: true,
});
