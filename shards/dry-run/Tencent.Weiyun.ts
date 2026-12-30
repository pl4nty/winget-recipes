export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.weiyun.com/download.html',
		regex: /WeiyunApp-Setup-WIN32-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://dldir1.qq.com/weiyun/electron-update/release/{version}/WeiyunApp-Setup-WIN32-{version}.exe',
		'https://dldir1.qq.com/weiyun/electron-update/release/{version}/WeiyunApp-Setup-X64-{version}.exe',
	],
});
