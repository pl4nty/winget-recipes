export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.den4b.com/news.atom',
		regex: /\s*versions\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.den4b.com/download/resizer/installer/{version}?token=winget'],
});
