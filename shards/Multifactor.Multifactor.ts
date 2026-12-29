export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.multifactor.com/latest/Multifactor_x64-setup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
