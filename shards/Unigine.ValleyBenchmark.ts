export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://benchmark.unigine.com/valley',
		regex: /Current version: (?<version>\d+(?:\.\d+)+)/i,
	},
	urls: ['https://assets.unigine.com/d/Unigine_Valley-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://benchmark.unigine.com/valley',
	},
});
