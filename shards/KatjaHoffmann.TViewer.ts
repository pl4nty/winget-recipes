export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://katjah.de/toris.html',
		regex: /Setups\/TViewer_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['http://katjah.de/Setups/TViewer_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'http://katjah.de/Setups/ChangeLogTV.txt',
	},
});
