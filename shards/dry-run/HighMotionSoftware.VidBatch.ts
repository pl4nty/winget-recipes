export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.highmotionsoftware.com/download-center/vidbatch',
		regex: /:<\/strong>\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.highmotionsoftware.com/download/vidbatch/setup-vidbatch-latest.exe'],
});
