export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://anyburn.com/version.ini',
		regex: /Number=(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://anyburn.com/anyburn_setup.exe'],
});
