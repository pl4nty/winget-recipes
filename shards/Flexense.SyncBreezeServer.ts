export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.syncbreeze.com/downloads.html',
		regex: /setups\/syncbreezesrv_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://www.syncbreeze.com/setups/syncbreezesrv_setup_v{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.syncbreeze.com/setups_x64/syncbreezesrv_setup_v{version}_x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.syncbreeze.com/news.html',
	},
});
