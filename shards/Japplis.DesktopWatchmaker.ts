export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/desktop-watchmaker/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/desktop-watchmaker/versions/DesktopWatchmaker-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/desktop-watchmaker/changes.txt',
	},
});
