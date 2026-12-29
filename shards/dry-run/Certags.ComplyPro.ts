export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.certags.com/label-printers/complypro-downloads/',
		regex: /ComplyPro_V(\d+(?:[._]\d+)+)_Signed\.zip/i,
	},
	urls: [
		{
			url: 'https://www.certags.com/ComplyPro_V{version}_Signed.zip',
			nestedInstallerMatches: ['**/Setup.msi'],
		},
	],
});
