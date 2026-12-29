export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://github.com/krishisrani61/exestorage/raw/main/Appel/setup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
