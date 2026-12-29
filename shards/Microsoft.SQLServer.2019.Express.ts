export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://go.microsoft.com/fwlink/?linkid=866658'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
