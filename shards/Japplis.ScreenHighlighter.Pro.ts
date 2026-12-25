export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/screen-highlighter/pro/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.japplis.com/screen-highlighter/pro/versions/ScreenHighlighterPro-{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/screen-highlighter/pro/changes.txt',
	},
});
