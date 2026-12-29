export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.den4b.com/changelogs/randpass',
		regex: /<tbody\s*id="v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.den4b.com/download/randpass/installer/{version}?token=winget'],
});
