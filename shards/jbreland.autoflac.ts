export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.legroom.net/software/autoflac',
		regex: /Current Version: (\d+(?:\.\d+)+),/i,
	},
	urls: [
		{
			url: 'https://www.legroom.net/files/software/autoflac{version|.|}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.legroom.net/files/software/autoflac_changelog.txt',
	},
});
