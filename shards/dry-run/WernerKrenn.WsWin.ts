export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.pc-wetterstation.de/ws32_en.exe'],
});
