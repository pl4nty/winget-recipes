export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/clipboard-history/pro/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.japplis.com/clipboard-history/pro/versions/ClipboardHistoryPro-{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/clipboard-history/pro/changes.txt',
	},
});
