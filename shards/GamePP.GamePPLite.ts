export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://dllite.gamepp.com/download/GamePPLite_Setup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
