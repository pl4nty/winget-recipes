export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://dl.google.com/dl/desktop/R/en/GoogleDesktopSetup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
