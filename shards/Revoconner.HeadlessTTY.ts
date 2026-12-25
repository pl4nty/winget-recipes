export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://raw.githubusercontent.com/revoconner/Headless-TTY/HEAD/src/main.cpp',
		regex: /headless-tty v(\d+(?:\.\d+)+) - /i,
	},
	urls: ['https://github.com/revoconner/Headless-TTY/releases/download/Latest/Headless-TTY.exe'],
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/revoconner/Headless-TTY#readme',
	},
});
