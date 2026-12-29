export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://highkeeplabs.com/downloads/HighkeepSetup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
