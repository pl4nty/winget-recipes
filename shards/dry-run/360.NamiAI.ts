export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://down.360safe.com/se/360namiai_setup_x64.exe'],
});
