export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://leanfps.com/download/',
		regex: /(\d+(?:\.\d+)+)\/LeanFPS-Setup-\d+(?:\.\d+)+\.exe/i,
	},
	urls: ['https://dl.leanfps.com/windows/{version}/LeanFPS-Setup-{version}.exe'],
});
