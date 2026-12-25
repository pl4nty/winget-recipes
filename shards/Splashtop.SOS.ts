export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.splashtop.com/sos/SplashtopSOS.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.splashtop.com/sos/SplashtopSOS.exe',
		header: 'etag',
	},
	replace: true,
});
