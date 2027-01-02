export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://tachosys.com/Product/digiCentralAuthenticate',
		regex: /Authenticate_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: ['https://www.prosysdev.com/downloads/Authenticate_{version}.exe'],
});
