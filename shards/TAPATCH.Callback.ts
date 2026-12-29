export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tapatch.com/',
		regex: /downloads\/Callback-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://tapatch.com/downloads/Callback-Setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://tapatch.com/tools/callback/',
	},
});
