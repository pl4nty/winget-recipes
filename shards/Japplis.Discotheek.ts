export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/discotheek/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/discotheek/versions/Discotheek-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/discotheek/changes.txt',
	},
});
