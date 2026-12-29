export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://devtools.wxqcloud.qq.com.cn/WechatWebDev/nightly/versions/config.json',
		regex: /(?<build>[0-9a-f]+)\/wechat_devtools_(?<version>\d+(?:\.\d+)+)_win32_x64\.exe/i,
	},
	urls: [
		'https://dldir1v6.qq.com/WechatWebDev/release/{captures.build}/wechat_devtools_{version}_win32_x64.exe',
	],
});
