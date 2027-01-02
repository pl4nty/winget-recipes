export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.maxthon.com/history/',
		regex: /Maxthon Browser 4 (\d+(?:\.\d+)+)<\/span>/i,
	},
	urls: ['https://download.mxfast.com/mxpast/mx{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.maxthon.com/history/',
	},
});
