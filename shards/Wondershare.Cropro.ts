export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.wondershare.com/cbs_down/cropro_full6128.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.wondershare.com/cbs_down/cropro_full6128.exe',
		header: 'etag',
	},
	replace: true,
});
