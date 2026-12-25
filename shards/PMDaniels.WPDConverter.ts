export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://wpdconverter.com/',
		regex: /WPDConverter-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://wpdconverter.com/downloads/WPDConverter-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://wpdconverter.com/release-notes',
	},
});
