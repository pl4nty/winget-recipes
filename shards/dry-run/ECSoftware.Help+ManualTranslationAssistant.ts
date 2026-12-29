export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.helpandmanual.com/downloads.html',
		regex: /\+Manual\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.helpandmanual.com/download/helpmanTA-setup-v{version|.|}.exe'],
});
