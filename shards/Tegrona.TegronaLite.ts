export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tegrona.com/download/',
		regex: /\/Tegrona-Lite-(?<version>\d+(?:\.\d+)+)-win-x64-setup\.exe/i,
	},
	urls: ['https://tegrona.com/Tegrona-Lite-{version}-win-x64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://tegrona.com/lite/',
	},
});
