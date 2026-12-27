export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sharemouse.com/download/changelog/',
		regex: /<tbody><tr><td>\d{1,2}\/\d{1,2}\/\d{4}<td>(\d+(?:\.\d+)+)<td>/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.sharemouse.com/download/changelog/',
	},
	urls: ['https://www.sharemouse.com/ShareMouseSetup.exe'],
});
