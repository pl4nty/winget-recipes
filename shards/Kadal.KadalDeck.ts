export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://deck.kadal.cc/changelog/',
		regex: /\s*app<\/a>\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://deck.kadal.cc/download/{version}/kadal-deck_{version}_windows-x64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://deck.kadal.cc/changelog/',
	},
});
