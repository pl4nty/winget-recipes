export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.neat-reader.cn/downloads/converter',
		regex:
			/neat-reader-app-release\.oss-cn-beijing\.aliyuncs\.com\/NeatConverter%20Setup%20(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://neat-reader-app-release.oss-cn-beijing.aliyuncs.com/NeatConverter%20Setup%20{version}.exe',
	],
});
