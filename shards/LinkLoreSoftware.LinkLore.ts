export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://linklore.app/pricing.html',
		regex: /\s*version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://dl.linklore.app/versions/{version}/LinkLore-win-Setup.exe'],
});
