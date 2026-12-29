export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://brutaloptimizer.com/changelog',
		regex: /BRUTALOptimizer-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://brutaloptimizer.com/downloads/BRUTALOptimizer-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://brutaloptimizer.com/changelog',
	},
});
