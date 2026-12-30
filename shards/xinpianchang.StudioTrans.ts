export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://trans.xinpianchang.com/',
		regex: /download\/windows\/StudioTrans-(?<version>\d+(?:\.\d+)+)-(?<build>\d+)\.exe/,
	},
	urls: [
		'https://qiniu-xpc0-thor.xpccdn.com/trans/download/windows/StudioTrans-{version}-{captures.build}.exe',
	],
});
