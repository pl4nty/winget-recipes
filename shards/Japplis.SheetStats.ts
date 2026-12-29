export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/sheet-stats/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/sheet-stats/versions/SheetStats-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/sheet-stats/changes.txt',
	},
});
