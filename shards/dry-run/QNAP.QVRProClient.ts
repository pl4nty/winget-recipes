export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.qnap.com/SoftwareReleaseS.xml',
		regex: /QVRProClientWinX64-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download.qnap.com/Storage/Utility/QVRProClientWinX64-{version}.exe',
		'https://download.qnap.com.cn/Storage/Utility/QVRProClientWinX64-{version}.exe',
	],
});
