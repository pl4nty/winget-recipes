export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://media.kingston.com/support/downloads/KSM_setup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
