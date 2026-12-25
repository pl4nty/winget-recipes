export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.resplendence.com/latencymon',
		regex: /Latest version: LatencyMon v\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.resplendence.com/download/LatencyMon.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.resplendence.com/latencymon_whatsnew',
	},
});
