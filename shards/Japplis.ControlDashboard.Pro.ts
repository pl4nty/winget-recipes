export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/control-dashboard/pro/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.japplis.com/control-dashboard/pro/versions/ControlDashboardPro-{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/control-dashboard/pro/changes.txt',
	},
});
