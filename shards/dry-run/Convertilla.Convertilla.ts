export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://convertilla.com/download/convertilla.exe'],
});
