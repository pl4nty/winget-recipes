export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://flexmusiclabs.com/download/ComposerFlex-Setup.msi'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
