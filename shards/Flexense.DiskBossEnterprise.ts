export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.diskboss.com/downloads.html',
		regex: /setups\/diskbossent_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://www.diskboss.com/setups/diskbossent_setup_v{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.diskboss.com/setups_x64/diskbossent_setup_v{version}_x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.diskboss.com/news.html',
	},
});
