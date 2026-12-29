export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.auslogics.com/en/file-recovery/auslogics-file-recovery-setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://downloads.auslogics.com/en/file-recovery/auslogics-file-recovery-setup.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.auslogics.com/en/software/file-recovery/ajax/history/',
	},
});
