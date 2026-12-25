export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.disktools.com/history/',
		regex: /<strong>Version (?<version>\d+(?:\.\d+)+)<\/strong>/i,
	},
	urls: [
		{
			url: 'https://software.lsoft.net/ActiveDataStudioSetup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.disktools.com/history/',
	},
	replace: true,
});
