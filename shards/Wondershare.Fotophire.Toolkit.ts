export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.wondershare.com/cbs_down/fotophire_full3316.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.wondershare.com/cbs_down/fotophire_full3316.exe',
		header: 'etag',
	},
	replace: true,
});
