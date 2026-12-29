export default defineShard({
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
});
