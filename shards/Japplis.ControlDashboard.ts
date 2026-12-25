export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/control-dashboard/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/control-dashboard/versions/ControlDashboard-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/control-dashboard/changes.txt',
	},
});
