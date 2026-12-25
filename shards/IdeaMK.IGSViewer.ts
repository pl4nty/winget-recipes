export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://igsviewer.com/',
		regex: /IGS Viewer (\d+(?:\.\d+)+)\s*<\/title>/i,
	},
	urls: ['https://igsviewer.com/download/igsviewersetup.exe'],
});
