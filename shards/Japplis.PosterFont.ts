export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/poster-font/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/poster-font/versions/PosterFont-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/poster-font/changes.txt',
	},
});
