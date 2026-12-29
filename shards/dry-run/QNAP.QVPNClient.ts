export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.qnap.com/SoftwareReleaseS.xml',
		regex: /Utility\/QNAPQVPNWindows-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download.qnap.com/Storage/Utility/QNAPQVPNWindows-{version}.exe',
		'https://download.qnap.com.cn/Storage/Utility/QNAPQVPNWindows-{version}.exe',
	],
});
