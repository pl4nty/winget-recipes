export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sterling.ltd/products/max-commander',
		regex: /reVersion":"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://sterling.ltd/download/MaxCommanderSetup-{version}.exe'],
});
