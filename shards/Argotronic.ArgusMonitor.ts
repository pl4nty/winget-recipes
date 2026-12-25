export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.argusmonitor.com/downloads/ArgusMonitor_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.argusmonitor.com/downloads/ArgusMonitor_Setup.exe',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.argusmonitor.com/history.php',
	},
	replace: true,
});
