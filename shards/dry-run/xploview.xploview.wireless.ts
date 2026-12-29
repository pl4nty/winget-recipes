export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.xploview.com/',
		regex: /xploview-wireless-setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.xploview.com/downloads/windows/xploview-wireless-setup-{version}.exe'],
});
