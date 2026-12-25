export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://r.getdoxie.com/app/doxie/release-notes.html',
		regex: /<h2>Doxie (?<version>\d+(?:\.\d+)+)\s/i,
	},
	urls: [
		{
			url: 'https://download.getdoxie.com/DoxieSetup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://r.getdoxie.com/app/doxie/release-notes.html',
	},
});
