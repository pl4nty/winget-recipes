export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://data.services.jetbrains.com/products/releases?code=MPS&latest=true&type=eap',
		regex: /MPS-(\d+(?:[._]\d+)+)-EAP1\.exe/i,
	},
	urls: ['https://download.jetbrains.com/mps/{version}/MPS-{version}-EAP1.exe'],
});
