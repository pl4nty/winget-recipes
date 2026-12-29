export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/nsis/rss?path=/',
		regex: /nsis-(\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/nsis/files/NSIS%203/{version}/nsis-{version}-setup.exe/download',
	],
});
