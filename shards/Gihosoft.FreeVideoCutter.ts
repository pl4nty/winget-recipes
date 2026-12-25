export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.gihosoft.com/download/adr/JJSVideoEditor_V2.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.gihosoft.com/download/adr/JJSVideoEditor_V2.exe',
		header: 'last-modified',
	},
});
