export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.tidal.com/desktop/TIDALSetup.exe'],
	replace: true,
});
