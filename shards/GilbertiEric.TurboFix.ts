export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://turbofix.it/TurboFix-Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://turbofix.it/TurboFix-Setup.exe',
		header: 'etag',
	},
	replace: true,
});
