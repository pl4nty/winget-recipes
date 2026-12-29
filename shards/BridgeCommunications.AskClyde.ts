export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.bridgeoc.com/dl/44/AskClyde-Setup.msi'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
