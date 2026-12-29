export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.smartbear.com/testengine/docs/release-notes/',
		regex: /\s*TestEngine\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://dl.eviware.com/testengine/{version}/ReadyAPITestEngine-x64-{version}.exe'],
});
