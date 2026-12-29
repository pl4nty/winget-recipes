export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.qnap.com/SoftwareReleaseS.xml',
		regex: /Utility\/QNAPExternalRAIDManagerWindows-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download.qnap.com/Storage/Utility/QNAPExternalRAIDManagerWindows-{version}.exe',
		'https://download.qnap.com.cn/Storage/Utility/QNAPExternalRAIDManagerWindows-{version}.exe',
	],
});
