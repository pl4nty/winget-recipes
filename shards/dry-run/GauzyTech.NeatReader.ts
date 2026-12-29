export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.neat-reader.cn/downloads/windows',
		regex: /NeatReader%20Setup%20(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://neat-reader-app-release.oss-cn-beijing.aliyuncs.com/NeatReader%20Setup%20{version}.exe',
	],
});
