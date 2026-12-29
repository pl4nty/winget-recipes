export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.quark.com/support/installers',
		regex: /QuarkUpdate(\d+(?:[._]\d+)+)B_Win\.zip/i,
	},
	urls: [
		{
			url: 'https://files.quark.com/Protected/qxp/QuarkUpdate{version}B_Win.zip',
			nestedInstallerMatches: ['Quark Update.msi'],
		},
	],
});
