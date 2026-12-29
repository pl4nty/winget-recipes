export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.secrypt.de/downloads/setup_digiSeal_reader.exe'],
});
