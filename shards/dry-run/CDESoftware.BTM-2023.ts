export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://static.cdesoftware.com/btm2023/BTM2023INSTALLER.EXE'],
});
