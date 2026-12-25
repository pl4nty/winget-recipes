export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/toolbox/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.japplis.com/toolbox/versions/Toolbox-{version}.exe',
		'https://www.japplis.com/toolbox/versions/Toolbox-{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/toolbox/changes.txt',
	},
});
