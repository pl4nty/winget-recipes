export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://d1.amazonfile.net/download/leawo_com/blurayplayer_setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://d1.amazonfile.net/download/leawo_com/blurayplayer_setup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.leawo.org/support/blu-ray-player-history.html',
	},
	replace: true,
});
