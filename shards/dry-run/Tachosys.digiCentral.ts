export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://tachosys.com/Product/digicentral-XML',
		regex: /downloads\/setup_digiCentralXML_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: ['https://www.prosysdev.com/downloads/setup_digiCentralXML_{version}.exe'],
});
