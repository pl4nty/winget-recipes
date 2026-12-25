export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hdsdr.de/wnew.html',
		regex: /Version (\d+\.\d+[a-z]?) \(/i,
	},
	urls: ['https://hdsdr.de/download/HDSDR_install.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.hdsdr.de/wnew.html',
	},
});
