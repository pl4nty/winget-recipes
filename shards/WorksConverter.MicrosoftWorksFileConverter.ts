export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://worksconverter.com/release-notes',
		regex: /The current public release is <strong[^>]*>(?<version>\d+(?:\.\d+)+)<\/strong>/i,
	},
	urls: [
		{
			url: 'https://worksconverter.com/download/WorksConverter-{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://worksconverter.com/release-notes',
	},
});
