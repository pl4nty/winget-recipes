export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://dl.cbackup.com/CBackupSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://dl.cbackup.com/CBackupSetup.exe',
		header: 'content-length',
	},
	releaseNotes: { releaseNotesUrl: 'https://www.cbackup.com/changelog.html' },
	replace: true,
});
