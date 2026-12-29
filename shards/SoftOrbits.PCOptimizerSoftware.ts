export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/pc-optimizer/',
		regex: /:\s*\d+;\s*font-size:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/PCOptimizerSetup.exe'],
});
