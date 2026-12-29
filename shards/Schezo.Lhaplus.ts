export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://www7a.biglobe.ne.jp/~schezo/',
		regex: /href="lpls(?<major>\d)(?<minor>\d)(?<patch>\d)\.exe"/i,
	},
	version: '{captures.major}.{captures.minor}.{captures.patch}.0',
	urls: [
		{
			url: 'http://www7a.biglobe.ne.jp/~schezo/lpls{captures.major}{captures.minor}{captures.patch}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'http://www7a.biglobe.ne.jp/~schezo/history.html',
	},
});
