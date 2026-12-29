export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.den4b.com/changelogs/shutter',
		regex: /<tbody\s*id="v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.den4b.com/download/shutter/installer/{version}?token=winget'],
});
