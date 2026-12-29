export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://www.tachosys.com/Product/digiConnect',
		regex: /downloads\/setup_digiConnect_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: ['https://www.prosysdev.com/downloads/setup_digiConnect_{version}.exe'],
});
