export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.glasswire.com/latest/GlassWireSetup.exe'],
});
