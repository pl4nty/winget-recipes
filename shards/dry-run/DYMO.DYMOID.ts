export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://download.dymo.com/dymo/Software/DYMO%20ID/swupdate/DZUpdate.en.xml',
		regex: /DYMOIDSetup\.(\d+(?:[._]\d+)+)\.exe/i,
	},
	urls: ['https://download.dymo.com/dymo/Software/DYMOID_{version}/DYMOIDSetup.{version}.exe'],
});
