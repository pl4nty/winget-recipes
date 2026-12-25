export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mailnino.cz/en/',
		regex: /mailnino_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
	urls: ['https://mailnino.cz/mailnino_{version}_x64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://mailnino.cz/en/novinky/',
	},
});
