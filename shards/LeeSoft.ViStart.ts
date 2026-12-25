export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://lee-soft.com/bin/windows-start-menu-vistart-8105344.exe'],
	state: {
		source: 'response-header',
		url: 'https://lee-soft.com/bin/windows-start-menu-vistart-8105344.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://lee-soft.com/vistart/whats-new/',
	},
	replace: true,
});
