export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.den4b.com/changelogs/colors',
		regex: /xt">Upgrade\s*the\s*build\s*environment\s*to\s*Lazarus\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.den4b.com/download/colors/installer/{version}?token=winget'],
});
