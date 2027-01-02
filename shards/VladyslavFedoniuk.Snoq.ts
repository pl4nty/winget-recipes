export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://snoq.io',
		regex: /><i>New<\/i>\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://snoq.io/releases/SNOQ-Setup-{version}.exe'],
});
