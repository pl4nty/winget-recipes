export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://go.microsoft.com/fwlink/?linkid=2379707'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
