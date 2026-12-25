export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://bitsum.com/files/corepriosetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://bitsum.com/files/corepriosetup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://bitsum.com/apps/coreprio/',
	},
});
