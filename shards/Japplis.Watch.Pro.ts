export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/watch/pro/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/watch/pro/versions/WatchPro-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/watch/pro/changes.txt',
	},
});
