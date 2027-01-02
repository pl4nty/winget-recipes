export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://et-app-update.oss-cn-hangzhou.aliyuncs.com/Windows/ElitechLog/Server.xml',
		regex: /ElitechLog-Update-V(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://et-app-update.oss-cn-hangzhou.aliyuncs.com/Windows/ElitechLog/ElitechLog-Update-V{version}.exe',
	],
});
