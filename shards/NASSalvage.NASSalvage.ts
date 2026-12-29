export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://nassalvage.com/dl/NASSalvage-Setup-latest.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
