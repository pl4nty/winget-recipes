export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://files.rootsmagic.com/RM6/RM6Setup.exe'],
	replace: true,
});
