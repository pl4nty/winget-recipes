export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.qnap.com/SoftwareReleaseS.xml',
		regex: /QNAPQsyncClientWindows-(\d+(?:\.\d+)+)-x86\.exe/i,
	},
	urls: [
		'https://download.qnap.com/Storage/Utility/QNAPQsyncClientWindows-{version}-x86.exe',
		'https://download.qnap.com.cn/Storage/Utility/QNAPQsyncClientWindows-{version}-x86.exe',
	],
});
