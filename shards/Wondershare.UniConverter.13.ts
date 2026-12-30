export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.wondershare.com/cbs_down/uniconverter13_full9629.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.wondershare.com/cbs_down/uniconverter13_full9629.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://videoconverter.wondershare.com/what-is-new.html',
	},
});
