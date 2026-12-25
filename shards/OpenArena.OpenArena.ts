export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/oarena/rss?path=/',
		regex: /\/oarena\/files\/openarena-(\d+(?:\.\d+)+)\.zip\/download/i,
	},
	urls: ['https://sourceforge.net/projects/oarena/files/openarena-{version}.zip/download'],
	releaseNotes: {
		releaseNotesUrl: 'https://openarena.ws/board/index.php?topic=4451.0',
	},
});
