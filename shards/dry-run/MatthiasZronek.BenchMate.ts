export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://benchmate.org/',
		regex: /version\\":\\"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://dl.benchmate.org/bm-{version}.exe'],
});
