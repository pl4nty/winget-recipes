export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.wondershare.com/cbs_down/fotophire-slideshow-maker_full4583.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.wondershare.com/cbs_down/fotophire-slideshow-maker_full4583.exe',
		header: 'etag',
	},
	replace: true,
});
