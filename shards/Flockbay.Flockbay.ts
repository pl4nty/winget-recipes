export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://flockbay.com/downloads/Flockbay_x64-setup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
