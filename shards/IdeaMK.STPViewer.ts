export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://stpviewer.com/',
		regex: /STP Viewer (\d+(?:\.\d+)+)\s*<\/title>/i,
	},
	urls: ['https://stpviewer.com/download/stviewersetup.exe'],
});
