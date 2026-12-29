export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.diskpulse.com/downloads.html',
		regex: /setups\/diskpulseent_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://www.diskpulse.com/setups/diskpulseent_setup_v{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.diskpulse.com/setups_x64/diskpulseent_setup_v{version}_x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.diskpulse.com/news.html',
	},
});
