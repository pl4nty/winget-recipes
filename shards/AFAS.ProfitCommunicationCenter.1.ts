export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://klant.afas.nl/update-center/downloads',
		regex: /PccSetup(\d+(?:[._]\d+)+)\.exe/i,
	},
	urls: ['https://profitdownload.afas.nl/download/PCC/PccSetup{version}.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
