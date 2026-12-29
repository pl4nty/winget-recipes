export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://update.loxone.com/updatecheck.xml',
		regex: /LoxoneConfigSetup_(\d+)\.zip/i,
	},
	urls: ['https://updatefiles.loxone.com/LoxConfig/LoxoneConfigSetup_{version}.zip'],
});
