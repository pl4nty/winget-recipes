export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.lebo.cn/downUrl.json',
		regex: /(?<build>\d+)-lebo-(?<part2>\d+)-(?<version>\d+(?:\.\d+)+)-x64\.exe/i,
	},
	urls: [
		'https://download.mirrorcast.cn/release/electron/packages/prod/{captures.build}-lebo-{captures.part2}-{version}-x64.exe',
	],
});
