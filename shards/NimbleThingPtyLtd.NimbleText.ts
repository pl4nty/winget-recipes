export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://nimbletext.com/Download/NimbleText.exe'],
	state: {
		source: 'response-header',
		url: 'https://nimbletext.com/Download/NimbleText.exe',
		header: 'content-length',
	},
	replace: true,
});
