export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://lansender.com/en/downloads/windows/',
		regex: /(\d+(?:\.\d+)+)\/lansender-win\.exe/i,
	},
	urls: [
		'https://lansender.com/releases/windows/{version}/lansender-win.exe',
		'https://lansender.com/releases/windows-arm64/{version}/lansender-win-arm64.exe',
	],
});
