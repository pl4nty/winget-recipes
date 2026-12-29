export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://staruml.io/help',
		regex: /\/api-docs\/(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://update.staruml.io/releases-v7/StarUML%20Setup%20{version}.exe'],
});
