export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ssesetup.com/download.html',
		regex: /SSESetup[\d-]+\.exe">[^<]*<\/a>\s*<i>Version (\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.ssesetup.com/downloads/SSESetup{version|.|-}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ssesetup.com/changelog.html',
	},
});
