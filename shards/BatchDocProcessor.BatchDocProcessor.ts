export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://batchdocprocessor.com/release-notes',
		regex: /">Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://batchdocprocessor.com/releases/{version}/BatchDocProcessor-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://batchdocprocessor.com/release-notes',
	},
});
