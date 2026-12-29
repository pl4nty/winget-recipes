export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://flexmusiclabs.com/download/PianoFlex-Setup.msi'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
