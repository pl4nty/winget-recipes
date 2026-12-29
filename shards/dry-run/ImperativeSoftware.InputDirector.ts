export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://inputdirector.com/downloads.html',
		regex: /downloads\/InputDirector\.v(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://inputdirector.com/downloads/InputDirector.v{version}.zip'],
});
