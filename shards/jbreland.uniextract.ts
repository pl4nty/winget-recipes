export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.legroom.net/software/uniextract',
		regex: /Current Version: (\d+(?:\.\d+)+),/i,
	},
	urls: [
		{
			url: 'https://www.legroom.net/files/software/uniextract{version|.|}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.legroom.net/files/software/uniextract_changelog.txt',
	},
});
