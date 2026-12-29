export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://files.rootsmagic.com/RM8/RootsMagic8Setup.exe'],
	replace: true,
});
