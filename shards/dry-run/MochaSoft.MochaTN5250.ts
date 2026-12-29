export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.mochasoft.dk/tn5250_release.htm',
		regex: /tn(\d+)\.msi/i,
	},
	urls: ['https://www.mochasoft.dk/tn{version}.msi'],
});
