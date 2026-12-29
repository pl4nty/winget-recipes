export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.memoq.com/release-notes/',
		regex: /-version="(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://dl.memoq.com/memoq/memoQ-{version}.exe'],
});
