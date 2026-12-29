export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/sheet-viewer/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/sheet-viewer/versions/SheetViewer-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/sheet-viewer/changes.txt',
	},
});
