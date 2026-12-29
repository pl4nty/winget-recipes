export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.wavemetrics.net/Downloads/Win/setupIgor6-64.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.wavemetrics.net/Downloads/Win/setupIgor6-64.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.wavemetrics.com/news',
	},
});
