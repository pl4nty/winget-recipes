export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.qnap.com/SoftwareReleaseS.xml',
		regex: /QNAPQuDedupExToolWindows-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download.qnap.com/Storage/Utility/QNAPQuDedupExToolWindows-{version}.exe',
		'https://download.qnap.com.cn/Storage/Utility/QNAPQuDedupExToolWindows-{version}.exe',
	],
});
