export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.den4b.com/products/hasher',
		regex: /\s*version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.den4b.com/download/hasher/installer/{version}?token=winget'],
});
