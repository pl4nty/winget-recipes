export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://freevirtualkeyboard.com/FreeVKSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://freevirtualkeyboard.com/FreeVKSetup.exe',
		header: 'etag',
	},
	replace: true,
});
