export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.catlight.io/rel/win/beta/RELEASES',
		regex: /\d+DDA\d+FE\d+D\d+F\d+B\d+AF\d+DD\d+AF\s*CatLight-(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.catlight.io/rel/win/beta/CatLightSetup-{version}.exe'],
});
