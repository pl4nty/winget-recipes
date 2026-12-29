export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.elektronicznypodpis.pl/en/applications-and-drivers',
		regex: /\s*Application\s*\(version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://cdn.elektronicznypodpis.pl/SzafirHost/szafirhost_x86.msi',
		'https://cdn.elektronicznypodpis.pl/SzafirHost/szafirhost.msi',
	],
});
