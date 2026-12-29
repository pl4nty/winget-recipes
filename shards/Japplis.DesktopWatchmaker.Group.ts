export default {
	'Japplis.DesktopWatchmaker': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.japplis.com/desktop-watchmaker/version.txt',
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: ['https://www.japplis.com/desktop-watchmaker/versions/DesktopWatchmaker-{version}.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.japplis.com/desktop-watchmaker/changes.txt',
		},
	}),
	'Japplis.DesktopWatchmaker.Widget': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.japplis.com/desktop-watchmaker/widget/version.txt',
			regex: /^(\d+(?:\.\d+)+)/i,
		},
		urls: [
			'https://www.japplis.com/desktop-watchmaker/widget/versions/DesktopWatchmakerWidget-{version}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.japplis.com/desktop-watchmaker/widget/changes.txt',
		},
	}),
};
