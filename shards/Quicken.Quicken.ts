export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.quicken.com/windows/Quicken.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.quicken.com/windows/Quicken.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://info.quicken.com/win/windows-release-notes',
	},
	replace: true,
});
