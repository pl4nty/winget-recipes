export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/post-on-screen/pro/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/post-on-screen/pro/versions/PostOnScreenPro-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/post-on-screen/pro/changes.txt',
	},
});
