export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://www.wavemetrics.net/Downloads/Win/setupIgor7.exe',
		'https://www.wavemetrics.net/Downloads/Win/setupIgor7J.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://www.wavemetrics.net/Downloads/Win/setupIgor7.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.wavemetrics.com/news',
	},
});
