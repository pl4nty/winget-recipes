export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/crystalmarkretro/rss',
		regex: /\/files\/(\d+(?:\.\d+)+[a-z]?)\/CrystalMarkRetro\d+(?:_\d+)+[a-z]?Shizuku\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/crystalmarkretro/files/{version}/CrystalMarkRetro{version|.|_}Shizuku.exe',
	],
});
