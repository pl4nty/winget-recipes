export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.aida64.com/aida64business770.zip'],
	state: {
		source: 'response-header',
		url: 'https://download.aida64.com/aida64business770.zip',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.aida64.com/news',
	},
});
