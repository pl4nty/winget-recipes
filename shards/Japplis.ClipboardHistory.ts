export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/clipboard-history/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/clipboard-history/versions/ClipboardHistory-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/clipboard-history/changes.txt',
	},
});
