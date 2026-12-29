export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://worksheetcrafter.com/de/downloads/vollversion',
		regex: /(\d+)GAqjRGi/i,
	},
	urls: ['https://www.hidrive.strato.com/wget/{version}GAqjRGi'],
});
