export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://dl.360safe.com/installer/web/PalmInputSetup.exe'],
});
