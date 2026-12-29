export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.snelstart.nl/snelstart-download',
		regex: /Setup_SnelStart12_v(\d+(?:[._]\d+)+)\.exe/i,
	},
	urls: ['https://cdn.snelstart.nl/downloads/Setup_SnelStart12_v{version}.exe'],
});
