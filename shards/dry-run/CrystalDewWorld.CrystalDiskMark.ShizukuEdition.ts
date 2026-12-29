export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/crystaldiskmark/rss',
		regex: /\/files\/(\d+(?:\.\d+)+[a-z]?)\/CrystalDiskMark\d+(?:_\d+)+[a-z]?Shizuku\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/crystaldiskmark/files/{version}/CrystalDiskMark{version|.|_}Shizuku.exe/download',
	],
});
