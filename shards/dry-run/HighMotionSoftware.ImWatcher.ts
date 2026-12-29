export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.highmotionsoftware.com/download-center/imwatcher',
		regex: /:<\/strong>\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.highmotionsoftware.com/download/imwatcher/file/imwatcher-setup.exe'],
});
