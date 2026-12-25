export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/toolbox/pro/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.japplis.com/toolbox/pro/versions/ToolboxPro-{version}.exe',
		'https://www.japplis.com/toolbox/pro/versions/ToolboxPro-{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/toolbox/pro/changes.txt',
	},
});
