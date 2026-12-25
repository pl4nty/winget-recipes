export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://qsextreme.com/mtutest/',
		regex: /latest tool \([^v]*v(\d+\.\d+[a-z]?\d*)/i,
	},
	urls: ['http://qsextreme.com/mtutest/mtutest.zip'],
	releaseNotes: {
		releaseNotesUrl: 'http://qsextreme.com/mtutest/',
	},
});
