export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://anvilstudio.com/x64/asinstall.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://anvilstudio.com/x/asinstall.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://anvilstudio.com/x64/asinstall.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://anvilstudio.com/history.htm',
	},
});
