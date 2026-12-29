export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.xploview.com/',
		regex: /downloads\/xploview-legacy-windows-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.xploview.com/downloads/xploview-legacy-windows-{version}.exe'],
});
