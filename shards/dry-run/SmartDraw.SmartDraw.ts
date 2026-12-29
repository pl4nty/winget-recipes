export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://waz.smartdraw.com/downloads/electron/SmartDrawSetup.exe'],
});
