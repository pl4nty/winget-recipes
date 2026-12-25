export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://www.wavemetrics.net/Downloads/Win/setupIgor9.exe',
		'https://www.wavemetrics.net/Downloads/Win/setupIgor9J.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://www.wavemetrics.net/Downloads/Win/setupIgor9.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.wavemetrics.com/news',
	},
});
