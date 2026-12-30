export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://timelinescan.com/frontback-scanner/',
		regex: /FrontBack-Scanner-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://timelinescan.com/downloads/FrontBack-Scanner-Setup-{version}.exe'],
});
