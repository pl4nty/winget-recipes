export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://bursucm.com/bursulink',
		regex: /BURSUlink-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://bursusofts.com/downloads/BURSUlink-Setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://bursucm.com/bursulink',
	},
});
