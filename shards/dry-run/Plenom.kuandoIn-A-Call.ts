export default defineShard({
	strategy: 'page-match',
	version: '{version}.0.0',
	pageMatch: {
		url: 'https://www.plenom.com/downloads/download-software/',
		regex: /:\d+;--h\d+_typography-line-height:(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.plenom.com/download/362460'],
});
