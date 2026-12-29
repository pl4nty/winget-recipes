export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.asctimetables.com/',
		regex: /aScTimeTables_(\d+(?:[._]\d+)+)\.exe/i,
	},
	urls: ['https://www.asctimetables.com/download/aScTimeTables_{version}.exe'],
});
