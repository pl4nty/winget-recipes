export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.antp.be/software/renamer/download',
		regex: /Version (\d+(?:\.\d+)+) - Complete package/i,
	},
	urls: ['https://update.antp.be/renamer/antrenamer2_install.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.antp.be/software/renamer/history',
	},
});
