export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.qnap.com/SoftwareReleaseS.xml',
		regex: /QNAPQfinderProWindows-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download.qnap.com/Storage/Utility/QNAPQfinderProWindows-{version}.exe',
		'https://download.qnap.com.cn/Storage/Utility/QNAPQfinderProWindows-{version}.exe',
	],
});
