export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.phraseexpress.com/download/changelog/',
		regex: /<tbody><tr><td>\d{1,2}\/\d{1,2}\/\d{4}<td>(\d+(?:\.\d+)+)<td>/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.phraseexpress.com/download/changelog/',
	},
	urls: ['https://www.phraseexpress.com/PhraseExpressSetup.exe'],
});
