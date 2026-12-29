export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/applet-runner/pro/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/applet-runner/pro/versions/AppletRunnerPro-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/applet-runner/pro/changes.txt',
	},
});
