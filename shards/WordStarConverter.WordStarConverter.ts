export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://wordstarconverter.com/',
		regex: /"softwareVersion":"(\d+(?:\.\d+)+)"/,
	},
	urls: ['https://wordstarconverter.com/downloads/WordStarConverter-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://wordstarconverter.com/release-notes',
	},
});
