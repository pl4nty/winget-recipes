export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tapatch.com/',
		regex: /downloads\/DeadCenter-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://tapatch.com/downloads/DeadCenter-Setup-{version}.exe'],
});
