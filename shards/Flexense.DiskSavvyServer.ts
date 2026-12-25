export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.disksavvy.com/downloads.html',
		regex: /setups\/disksavvysrv_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://www.disksavvy.com/setups/disksavvysrv_setup_v{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.disksavvy.com/setups_x64/disksavvysrv_setup_v{version}_x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.disksavvy.com/news.html',
	},
});
