export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.glarysoft.com/gusetup.exe'],
});
