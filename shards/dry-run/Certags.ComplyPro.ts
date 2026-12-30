export default defineShard({
	strategy: 'page-match',
	version: '1.0.{version}',
	pageMatch: {
		url: 'https://www.certags.com/label-printers/complypro-downloads/',
		regex: /ComplyPro_V1\.(?<version>\d+)_(?<date>[\d_]+)_Signed\.zip/i,
	},
	urls: ['https://www.certags.com/ComplyPro_V1.{version}_{captures.date}_Signed.zip'],
});
