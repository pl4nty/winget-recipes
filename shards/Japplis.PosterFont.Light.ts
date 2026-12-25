export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/poster-font/light/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/poster-font/light/versions/PosterFontLight-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/poster-font/light/changes.txt',
	},
});
