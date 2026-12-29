export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://go.microsoft.com/fwlink/?linkid=853017'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
