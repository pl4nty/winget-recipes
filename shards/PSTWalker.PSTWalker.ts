export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pstwalker.com/pstwalker.html',
		regex: /Version (\d+\.\d+)/i,
	},
	urls: ['https://downloads.pstwalker.com/pstwalker{version|.|}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.pstwalker.com/pstwalker.html',
	},
});
