export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://kurtzimmermann.com/downev_en.html',
		regex: /Version (?<version>\d+(?:\.\d+)+)/i,
	},
	urls: ['https://kurtzimmermann.com/files/EventLogViewer.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://kurtzimmermann.com/downev_en.html',
	},
});
