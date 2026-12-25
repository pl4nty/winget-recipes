export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.doxygen.nl/download.html',
		regex: /doxygen-(\d+\.\d+\.\d+)-setup\.exe/i,
	},
	urls: [
		{
			url: 'https://www.doxygen.nl/files/doxygen-{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.doxygen.nl/manual/changelog.html',
	},
});
