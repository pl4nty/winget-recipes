export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://www.andrelouis.com/qws/dlmain.htm',
		regex: /The latest release \(version (\d+\.\d+)\)/i,
	},
	urls: ['http://www.andrelouis.com/qws/pub/qws{version|.|}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'http://www.andrelouis.com/qws/dlmain.htm',
	},
});
