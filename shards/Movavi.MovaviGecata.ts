export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://img.movavi.com/changelog/game-capture/changelog',
		regex: /new in Gecata by Movavi (\d+(?:\.\d+)+)/i,
	},
	urls: ['https://cs18.movavi.com/x64/MovaviGecataSetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://img.movavi.com/changelog/game-capture/changelog',
	},
});
