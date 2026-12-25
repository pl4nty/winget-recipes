export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://github.com/EKA2L1/EKA2L1/releases/download/continous/EKA2L1-Windows-x86_64.zip',
			nestedInstallerMatches: ['eka2l1_qt.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://github.com/EKA2L1/EKA2L1/releases/download/continous/EKA2L1-Windows-x86_64.zip',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/EKA2L1/EKA2L1/releases/tag/continous',
	},
	replace: true,
});
