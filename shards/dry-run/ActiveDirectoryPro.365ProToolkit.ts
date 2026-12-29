export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://activedirectorypro.com/download',
		regex: /(\d+)ProToolkit\.exe/i,
	},
	urls: ['https://store.activedirectorypro.com/downloads/{version}ProToolkit.exe'],
});
