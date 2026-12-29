export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://snipocket.com/',
		regex: /eVersion":\s*"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://snipocket.com/download/Snipocket-Setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://snipocket.com/changelog.html',
	},
});
