export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://codesector.com/updates/teracopy.txt',
		regex: /teracopy(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://codesector.com/files/teracopy{version}.exe'],
});
