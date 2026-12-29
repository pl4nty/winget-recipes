export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://files.astutegraphics.com/AstuteManager.msi'],
});
