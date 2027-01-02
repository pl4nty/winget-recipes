export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.lenovo.com/consumer/options/setup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
