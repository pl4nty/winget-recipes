export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sw.ekahau.com/download/capture/',
		regex: /setup\/Ekahau Capture-(\d+(?:\.\d+)+)\.0-Setup\.exe/i,
	},
	urls: ['https://sw.ekahau.com/download/capture/setup/Ekahau%20Capture-{version}.0-Setup.exe'],
});
