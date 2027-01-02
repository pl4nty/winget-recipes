export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.asoftis.eu/en/3d-box-creator/',
		regex: /reVersion":"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.asoftis.cz/download/A3DBoxCreatorSetup-{version}.exe'],
});
