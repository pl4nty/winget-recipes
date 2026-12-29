export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://ttyplus.com/download/mtputty_setup.exe'],
});
