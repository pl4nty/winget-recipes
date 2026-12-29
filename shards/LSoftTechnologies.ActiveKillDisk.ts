export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.killdisk.com/history.htm',
		regex: /Active@ KillDisk v\.(\d+\.\d+\.\d+)/i,
	},
	urls: [
		{
			url: 'https://download.lsoft.net/KillDisk-Freeware-Setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.killdisk.com/history.htm#responsive-example-table',
	},
	replace: true,
});
