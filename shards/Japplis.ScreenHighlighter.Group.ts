export default {
	'Japplis.ScreenHighlighter': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.japplis.com/screen-highlighter/version.txt',
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: ['https://www.japplis.com/screen-highlighter/versions/ScreenHighlighter-{version}.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.japplis.com/screen-highlighter/changes.txt',
		},
	}),
	'Japplis.ScreenHighlighter.Pro': defineShard({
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
	}),
};
