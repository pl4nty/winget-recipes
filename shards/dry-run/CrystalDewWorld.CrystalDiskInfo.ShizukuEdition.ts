export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/crystaldiskinfo/rss',
		regex: /\/files\/(\d+(?:\.\d+)+[a-z]?)\/CrystalDiskInfo\d+(?:_\d+)+[a-z]?Shizuku\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/crystaldiskinfo/files/{version}/CrystalDiskInfo{version|.|_}Shizuku.exe/download',
	],
});
