export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://www.ableword.net/downloads.html',
		regex: /Version (\d+(?:\.\d+)+)/i,
	},
	urls: ['http://www.ableword.net/ableword.exe'],
});
