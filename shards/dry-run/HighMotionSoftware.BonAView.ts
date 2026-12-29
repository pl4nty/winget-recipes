export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.highmotionsoftware.com/download-center/bonaview',
		regex: /:<\/strong>\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.highmotionsoftware.com/download/BonAView/file/setup-bonaview-latest.exe'],
});
