export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://files.gpg4win.org/?C=N;O=D;V=1;P=*.exe;F=0',
		regex: /gpg4win-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://files.gpg4win.org/gpg4win-{version}.exe'],
});
