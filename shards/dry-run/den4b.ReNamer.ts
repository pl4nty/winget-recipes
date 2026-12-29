export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.den4b.com/changelogs/renamer',
		regex: /<tbody\s*id="v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.den4b.com/download/renamer/installer/{version}?token=winget'],
});
