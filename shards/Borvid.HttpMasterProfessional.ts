export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.httpmaster.net/download',
		regex: /\/downloads\/httpmaster_x64_(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		{
			url: 'https://www.httpmaster.net/downloads/httpmaster_x64_{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.httpmaster.net/downloads/httpmaster_arm64_{version}.msi',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.httpmaster.net/history',
	},
});
