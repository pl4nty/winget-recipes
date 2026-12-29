export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.permissionsreporter.com/support/releasenotes',
		regex: />Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.permissionsreporter.com/content/download/{version}/pr-setup.exe',
			overrides: { Architecture: 'x64' },
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.permissionsreporter.com/support/releasenotes',
	},
});
