export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tapatch.com/',
		regex: /downloads\/ForeverCrypt-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://tapatch.com/downloads/ForeverCrypt-Setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://tapatch.com/tools/forevercrypt/',
	},
});
