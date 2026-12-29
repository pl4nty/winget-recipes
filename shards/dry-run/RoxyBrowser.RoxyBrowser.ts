export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://roxybrowser.com/download',
		regex: /(\d+(?:\.\d+)+)\/RoxyBrowser_x64_\d+(?:\.\d+)+\.exe/i,
	},
	urls: [
		'https://lumibrowser-hk.oss-cn-hongkong.aliyuncs.com/public/package/app/Windows/32/{version}/RoxyBrowser_x86_{version}.exe',
		'https://lumibrowser-hk.oss-cn-hongkong.aliyuncs.com/public/package/app/Windows/64/{version}/RoxyBrowser_x64_{version}.exe',
	],
});
