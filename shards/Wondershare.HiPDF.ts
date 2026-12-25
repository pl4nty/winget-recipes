export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.wondershare.com/cbs_down/hipdf-desktop_full7411.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.wondershare.com/cbs_down/hipdf-desktop_full7411.exe',
		header: 'etag',
	},
	replace: true,
});
