export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.jsoftware.com/download/j9.5/install/',
		regex: /href="\.\/j(9\.5\.\d+)_win64_slim\.exe"/i,
	},
	urls: [
		'https://www.jsoftware.com/download/j9.5/install/j{version}_win64_slim.exe',
		'https://www.jsoftware.com/download/j9.5/install/j{version}_win64_slim.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://code.jsoftware.com/wiki/System/ReleaseNotes/J9.5',
	},
});
