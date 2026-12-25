export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.netbsd.org/~martin/rawrite32/download.html',
		regex: /rw32-setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.netbsd.org/~martin/download/rw32-setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.netbsd.org/~martin/rawrite32/download.html',
	},
});
