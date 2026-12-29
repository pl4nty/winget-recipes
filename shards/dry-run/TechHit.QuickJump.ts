export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.techhit.com/QuickJump/download.html',
		regex: /\s*version\s*\(v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.techhit.com/download/QuickJump2_setup.exe'],
});
