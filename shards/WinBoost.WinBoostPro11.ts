export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://winboost.ro/#whats-new',
		regex: /WinBoost-Pro-11-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://downloads.winboostapp.com/WinBoost-Pro-11-Setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://winboost.ro/#whats-new',
	},
});
