export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://knowledge.maxcutsoftware.com/help/maxcut-release-history',
		regex: /"\d+">Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://s3.amazonaws.com/download.maxcutsofware.com/maxcutsetup.exe'],
});
