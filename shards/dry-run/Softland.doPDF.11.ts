export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.dopdf.com/download/setup/dopdf-11.exe'],
});
