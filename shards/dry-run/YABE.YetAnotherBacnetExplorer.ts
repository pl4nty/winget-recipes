export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/yetanotherbacnetexplorer/rss?path=/',
		regex: /SetupYabe_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/yetanotherbacnetexplorer/files/SetupYabe_v{version}.exe/download',
	],
});
