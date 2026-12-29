export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.high-logic.com/font-generator/scanahand/changelog',
		regex: /">Scanahand\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.high-logic.com/ScanahandSetup.exe'],
});
