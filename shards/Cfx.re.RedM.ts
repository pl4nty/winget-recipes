export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://content.cfx.re/mirrors/client_download/RedM.exe'],
	state: {
		source: 'response-header',
		url: 'https://content.cfx.re/mirrors/client_download/RedM.exe',
		header: 'etag',
	},
	replace: true,
});
