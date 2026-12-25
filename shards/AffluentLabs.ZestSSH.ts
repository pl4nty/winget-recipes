export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://zestssh.com/download',
		regex: /\/downloads\/ZestSSH\-(\d+(?:\.\d+)+)\-Setup\.exe/i,
	},
	urls: ['https://zestssh.com/downloads/ZestSSH-{version}-Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://zestssh.com/changelog',
	},
});
