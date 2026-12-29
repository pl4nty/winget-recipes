export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.techhit.com/JumpToWindow/download.html',
		regex: /\s*version<\/b>:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.techhit.com/download/JumpToWindow_setup.exe'],
});
