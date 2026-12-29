export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.permissionsreporter.com/support/releasenotes',
		regex: />Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.permissionsreporter.com/content/download/{version}/pr-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.permissionsreporter.com/support/releasenotes',
	},
});
