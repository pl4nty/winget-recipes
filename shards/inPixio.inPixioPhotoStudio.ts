export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: ['https://filecdn.inpixio.com/Photo_Studio/EN/InPixio_PhotoStudio_EN_NT.exe'],
});
