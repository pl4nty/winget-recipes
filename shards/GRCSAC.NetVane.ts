export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://netvane.doorvane.com/download',
		regex: /\/downloads\/NetVane\-Setup\-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://netvane.doorvane.com/downloads/NetVane-Setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://netvane.doorvane.com/changelog/',
	},
});
