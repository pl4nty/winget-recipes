export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.wondershare.com/cbs_down/pdf-converter-pro_full839.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.wondershare.com/cbs_down/pdf-converter-pro_full839.exe',
		header: 'etag',
	},
	replace: true,
});
