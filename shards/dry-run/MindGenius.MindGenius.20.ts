export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.mindgenius.com/download/',
		regex: /MindGenius(\d+)\.exe/i,
	},
	urls: ['https://edge.mindgenius.com/MindGenius{version}.exe'],
});
