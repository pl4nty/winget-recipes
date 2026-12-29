export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dupscout.com/downloads.html',
		regex: /setups\/dupscoutsrv_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://www.dupscout.com/setups/dupscoutsrv_setup_v{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.dupscout.com/setups_x64/dupscoutsrv_setup_v{version}_x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.dupscout.com/news.html',
	},
});
