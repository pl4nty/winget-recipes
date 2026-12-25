export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.wondershare.com/pdfelement7_en.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.wondershare.com/pdfelement7_en.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://pdf.wondershare.com/whats-new.html',
	},
	replace: true,
});
