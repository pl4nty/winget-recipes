export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.rathlev-home.de/tools/download/innounpacker-setup.exe'],
});
