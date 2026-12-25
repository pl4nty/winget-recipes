export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://thefusebase.com/nimbusnote.exe'],
	state: {
		source: 'response-header',
		url: 'https://thefusebase.com/nimbusnote.exe',
		header: 'last-modified',
	},
	replace: true,
});
