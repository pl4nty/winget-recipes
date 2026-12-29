export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cairnea.com/hedgerow/',
		regex: /eVersion":\s*"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://downloads.cairnea.com/hedgerow/HedgerowSetup-{version}.exe'],
});
