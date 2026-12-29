export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cavalry.studio/docs/',
		regex: /:\s*<strong>(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://cavalry.studio/downloads/latest/Cavalry.msi'],
});
