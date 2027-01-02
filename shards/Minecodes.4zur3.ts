export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: ['https://dl.minecodes.de/4zur3-Setup.exe', 'https://dl.minecodes.de/4zur3-Setup.msi'],
});
