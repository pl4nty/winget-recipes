export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.coreftp.com/download/setupp.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.coreftp.com/download/CoreftpSetup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.coreftp.com/download/setup64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.coreftp.com/download/CoreftpSetup64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.coreftp.com/download/setupp.msi',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.coreftp.com/forums/viewtopic.php?t=4023051',
	},
	replace: true,
});
