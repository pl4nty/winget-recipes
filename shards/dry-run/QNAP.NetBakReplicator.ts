export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.qnap.com/SoftwareReleaseS.xml',
		regex: /Utility\/QNAPNetBakWindows-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download.qnap.com/Storage/Utility/QNAPNetBakWindows-{version}.exe',
		'https://download.qnap.com.cn/Storage/Utility/QNAPNetBakWindows-{version}.exe',
	],
});
