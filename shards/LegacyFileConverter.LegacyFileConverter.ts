export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://legacyfileconverter.com/',
		regex: /"softwareVersion":"(?<version>\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://pub-c9973c0c363640369ffe7f5eae00587f.r2.dev/LegacyFileConverter-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://legacyfileconverter.com/release-notes',
	},
});
