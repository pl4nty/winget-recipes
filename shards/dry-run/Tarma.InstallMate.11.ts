export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://tarma.com/download/tin11.txt',
		regex: /tin(\d+(?:[._]\d+)+)\.exe/i,
	},
	urls: ['https://tarma.com/download/tin{version}.exe'],
});
