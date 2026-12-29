export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.asoftis.cz/download/AsoftisLayoutKeeperSetup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
