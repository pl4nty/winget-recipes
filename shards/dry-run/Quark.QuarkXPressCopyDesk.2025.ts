export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.quark.com/support/installers',
		regex: /QCD(\d+(?:[._]\d+)+)_Win\.zip/i,
	},
	urls: ['https://files.quark.com/Protected/qxp/QCD{version}_Win.zip'],
});
