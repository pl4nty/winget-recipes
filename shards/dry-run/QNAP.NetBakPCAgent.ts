export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.qnap.com/SoftwareReleaseS.xml',
		regex: /QNAP_HDP_PC_Agent-(?<version>\d+(?:\.\d+)+)\.(?<build>\d+)\.exe/i,
	},
	urls: [
		'https://download.qnap.com/Storage/Utility/QNAP_HDP_PC_Agent-{version}.{captures.build}.exe',
		'https://download.qnap.com.cn/Storage/Utility/QNAP_HDP_PC_Agent-{version}.{captures.build}.exe',
	],
});
