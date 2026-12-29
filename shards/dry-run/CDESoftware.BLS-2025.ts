export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://static.cdesoftware.com/bls2025/BLS2025INSTALLER.EXE'],
});
