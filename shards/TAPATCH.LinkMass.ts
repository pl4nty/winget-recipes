export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tapatch.com/',
		regex: /downloads\/LinkMass-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://tapatch.com/downloads/LinkMass-Setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://tapatch.com/tools/linkmass/',
	},
});
