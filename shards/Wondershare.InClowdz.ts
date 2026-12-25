export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.wondershare.com/cbs_down/inclowdz_full7920.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.wondershare.com/cbs_down/inclowdz_full7920.exe',
		header: 'etag',
	},
	replace: true,
});
