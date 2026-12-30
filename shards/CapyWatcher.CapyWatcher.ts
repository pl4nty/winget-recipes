export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://capywatcher.com/en/download',
		regex: /(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://capywatcher.com/download/{version}.msi'],
	releaseNotes: { releaseNotesUrl: 'https://capywatcher.com/en/release-notes' },
});
