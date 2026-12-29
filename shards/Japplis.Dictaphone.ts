export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/dictaphone/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/dictaphone/versions/Dictaphone-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/dictaphone/changes.txt',
	},
});
