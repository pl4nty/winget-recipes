export default {
	'Japplis.ClipboardHistory': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.japplis.com/clipboard-history/version.txt',
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: ['https://www.japplis.com/clipboard-history/versions/ClipboardHistory-{version}.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.japplis.com/clipboard-history/changes.txt',
		},
	}),
	'Japplis.ClipboardHistory.Pro': defineShard({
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
	}),
};
