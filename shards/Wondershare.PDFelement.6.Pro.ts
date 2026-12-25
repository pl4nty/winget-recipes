export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.wondershare.com/cbs_down/pdfelement6-pro_full2990.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.wondershare.com/cbs_down/pdfelement6-pro_full2990.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://pdf.wondershare.com/whats-new.html',
	},
});
