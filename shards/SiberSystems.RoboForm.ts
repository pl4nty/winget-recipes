export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://services.roboform.com/dist/RoboForm-vsub-Enterprise.msi'],
	state: {
		source: 'response-header',
		url: 'https://services.roboform.com/dist/RoboForm-vsub-Enterprise.msi',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.roboform.com/news-windows',
	},
	replace: true,
});
