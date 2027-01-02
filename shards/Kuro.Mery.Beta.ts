export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.haijin-boys.com/software/mery/mery-3-8-10',
		regex: /MerySetup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://www.haijin-boys.com/download/MerySetup-{version}.exe',
		'https://www.haijin-boys.com/download/MerySetup-x64-{version}.exe',
	],
});
