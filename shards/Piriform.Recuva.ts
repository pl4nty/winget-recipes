export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://download.ccleaner.com/rcsetup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://download.ccleaner.com/rcsetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.ccleaner.com/rcsetup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.ccleaner.com/recuva/version-history',
	},
});
