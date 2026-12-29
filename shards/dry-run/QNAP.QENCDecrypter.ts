export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.qnap.com/SoftwareReleaseS.xml',
		regex: /QNAPQENCDecrypterWindows-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download.qnap.com/Storage/Utility/QNAPQENCDecrypterWindows-{version}.exe',
		'https://download.qnap.com.cn/Storage/Utility/QNAPQENCDecrypterWindows-{version}.exe',
	],
});
