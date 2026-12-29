export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.xploview.com/',
		regex: /xploview-setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.xploview.com/downloads/windows/xploview-setup-{version}.exe'],
});
