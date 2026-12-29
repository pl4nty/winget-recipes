export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www10.sync.com/install/',
		regex: /loudfiles:\s*'(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www10.sync.com/download/win/sync-installer-{version}.exe'],
});
