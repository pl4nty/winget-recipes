export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://baytale.com/api/v3/client/download'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
