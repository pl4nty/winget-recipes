export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://rssly.io',
		regex: /><b>New<\/b>\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://rssly.io/releases/RSSly-Setup-{version}.exe'],
});
