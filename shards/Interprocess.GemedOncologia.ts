export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['http://update.interprocess.com.br/install/GemedOncologia.exe'],
	state: {
		source: 'response-header',
		url: 'http://update.interprocess.com.br/install/GemedOncologia.exe',
		header: 'last-modified',
	},
});
