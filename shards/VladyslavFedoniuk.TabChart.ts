export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tabchart.com',
		regex: /<b>New<\/b>\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://tabchart.com/releases/TabChart-Setup-{version}.exe'],
});
