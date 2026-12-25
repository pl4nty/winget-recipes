export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.jlearnit.com/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.jlearnit.com/versions/JLearnIt-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.jlearnit.com/changes.txt',
	},
});
