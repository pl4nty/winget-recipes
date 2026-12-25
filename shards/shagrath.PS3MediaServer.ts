export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/ps3mediaserver/rss?path=/',
		regex: /\/pms-(\d+(?:\.\d+)+)-setup-full-x64\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/ps3mediaserver/files/pms-{version}-setup-full-x64.exe/download',
	],
});
