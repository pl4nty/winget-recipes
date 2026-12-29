export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://qxpinfo.quark.com/Autoupdate/QuarkServer.xml',
		regex: /A1F9C47E2D85B03F6C9E4A(\d+)D20B5F3\.zip/i,
	},
	urls: ['https://files.quark.com/Protected/srm/A1F9C47E2D85B03F6C9E4A{version}D20B5F3.zip'],
});
