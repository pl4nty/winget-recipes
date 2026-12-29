export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.high-logic.com/font-editor/fontcreator/changelog',
		regex: /FontCreator\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.high-logic.com/FontCreatorSetup.exe'],
});
