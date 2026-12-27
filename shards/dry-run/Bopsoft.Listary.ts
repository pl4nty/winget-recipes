export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://dl.listary.net/Listary.exe'],
});
