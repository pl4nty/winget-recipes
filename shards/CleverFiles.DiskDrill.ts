export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://win.cleverfiles.com/disk-drill-win-full.exe'],
	state: {
		source: 'response-header',
		url: 'https://win.cleverfiles.com/disk-drill-win-full.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.cleverfiles.com/help/news/',
	},
	replace: true,
});
