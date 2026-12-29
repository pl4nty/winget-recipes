export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://github.com/x86matthew/WoWMIPS/raw/refs/heads/main/Release/WoWMIPS.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
