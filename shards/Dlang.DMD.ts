export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.dlang.org/releases/LATEST',
		regex: /^(?<version>(?<major>\d+)\.\d+\.\d+)\s*$/i,
	},
	urls: ['https://downloads.dlang.org/releases/{captures.major}.x/{version}/dmd-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://dlang.org/changelog/{version}.html',
	},
});
