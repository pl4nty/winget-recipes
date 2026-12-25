export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://quattroproconverter.com/download',
		regex: /\/download\/QuattroProConverter-(?<version>\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://quattroproconverter.com/download/QuattroProConverter-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://quattroproconverter.com/release-notes',
	},
});
