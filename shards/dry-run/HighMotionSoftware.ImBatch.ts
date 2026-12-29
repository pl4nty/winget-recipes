export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.highmotionsoftware.com/download-center/imbatch',
		regex: /:<\/strong>\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.highmotionsoftware.com/download/ImBatch/file/setup-imbatch-latest-x32.exe',
		'https://www.highmotionsoftware.com/download/ImBatch/file/setup-imbatch-latest.exe',
	],
});
