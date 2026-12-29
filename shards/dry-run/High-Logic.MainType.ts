export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.high-logic.com/font-manager/maintype/changelog',
		regex: /">MainType\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.high-logic.com/MainTypeSetup.exe'],
});
