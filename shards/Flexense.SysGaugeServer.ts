export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sysgauge.com/downloads.html',
		regex: /setups\/sysgaugesrv_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://www.sysgauge.com/setups/sysgaugesrv_setup_v{version}.exe',
		'https://www.sysgauge.com/setups_x64/sysgaugesrv_setup_v{version}_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.sysgauge.com/news.html',
	},
});
