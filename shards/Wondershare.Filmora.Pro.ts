export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.wondershare.com/cbs_down/filmora_64bit_full4622.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.wondershare.com/cbs_down/filmora_64bit_full4622.exe',
		header: 'etag',
	},
	replace: true,
});
