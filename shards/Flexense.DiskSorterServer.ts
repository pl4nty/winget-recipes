export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.disksorter.com/downloads.html',
		regex: /setups\/disksortersrv_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://www.disksorter.com/setups/disksortersrv_setup_v{version}.exe',
		'https://www.disksorter.com/setups_x64/disksortersrv_setup_v{version}_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.disksorter.com/news.html',
	},
});
