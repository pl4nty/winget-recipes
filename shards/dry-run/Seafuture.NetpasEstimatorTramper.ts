export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://file.netpas.net/ftp/NetpasEstimator.exe'],
});
