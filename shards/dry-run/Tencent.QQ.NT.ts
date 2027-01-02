export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://cdn-go.cn/qq-web/im.qq.com_new/latest/rainbow/windowsConfig.js',
		regex: /(?<base>https:\/\/[^"]+\/QQ_(?<version>\d+(?:\.\d+)+)_\w+)_x86_01\.exe/i,
	},
	urls: [
		'{captures.base}_x86_01.exe',
		'{captures.base}_x64_01.exe',
		'{captures.base}_arm64_01.exe',
	],
});
