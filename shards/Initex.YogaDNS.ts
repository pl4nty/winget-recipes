export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://yogadns.com/download/',
		regex: /changelog-version">Version (\d+(?:\.\d+)+)</i,
	},
	urls: [
		{
			url: 'https://yogadns.com/download/YogaDNSSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://yogadns.com/download/',
	},
});
