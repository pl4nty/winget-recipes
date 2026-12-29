export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.makerbot.com/installer/release/MakerBotPrintInstaller.exe'],
});
