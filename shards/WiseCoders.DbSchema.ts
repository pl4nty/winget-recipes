export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dbschema.com/download.html',
		regex: /dbschema_windows_(\d+_\d+_\d+)\.exe/i,
	},
	version: '{version|_|.}',
	urls: ['https://dbschema.com/download/dbschema_windows_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://dbschema.com/release-notes/',
	},
});
