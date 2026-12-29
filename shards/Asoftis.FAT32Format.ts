export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.asoftis.cz/download/AsoftisFat32FormatSetup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
