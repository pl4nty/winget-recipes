export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://files.rootsmagic.com/RM7/RM7Setup.exe'],
	replace: true,
});
