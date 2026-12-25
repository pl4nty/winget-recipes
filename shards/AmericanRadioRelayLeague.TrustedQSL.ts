export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.arrl.org/tqsl-download',
		regex: /\/files\/file\/LoTW%20Instructions\/tqsl-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://www.arrl.org/files/file/LoTW%20Instructions/tqsl-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.arrl.org/files/file/LoTW%20Instructions/TrustedQSL-{version|.|-}-release.pdf',
	},
});
