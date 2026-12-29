export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://thinkman.com/dimension4/download.htm',
		regex: /href="d4time(?<file>\d+)\.msi">Download Dimension 4 v(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'http://thinkman.com/dimension4/d4time{captures.file}.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'http://thinkman.com/dimension4/download.htm',
	},
});
