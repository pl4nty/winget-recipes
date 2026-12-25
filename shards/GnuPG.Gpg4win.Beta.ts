export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://files.gpg4win.org/Beta/?C=M;O=D',
		regex: /href="gpg4win-(?<version>\d+(?:\.\d+)+-beta\d+)\/"/i,
	},
	urls: ['https://files.gpg4win.org/Beta/gpg4win-{version}/gpg4win-{version}.exe'],
});
