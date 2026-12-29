export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.edrawsoft.com/origin/orgchartcreator_full5373.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.edrawsoft.com/origin/orgchartcreator_full5373.exe',
		header: 'last-modified',
	},
	replace: true,
});
