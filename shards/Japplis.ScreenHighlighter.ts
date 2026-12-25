export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/screen-highlighter/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/screen-highlighter/versions/ScreenHighlighter-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/screen-highlighter/changes.txt',
	},
});
