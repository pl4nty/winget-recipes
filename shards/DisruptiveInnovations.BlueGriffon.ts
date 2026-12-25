export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'http://bluegriffon.org/freshmeat/',
		regex: /href="(\d+(?:\.\d+)+)\/"/i,
	},
	urls: ['http://bluegriffon.org/freshmeat/{version}/bluegriffon-{version}.win-x86_64.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/therealglazou/bluegriffon/releases/tag/{version}',
	},
});
