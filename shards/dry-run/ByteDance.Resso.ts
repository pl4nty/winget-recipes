export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tron-sg.bytelemon.com/api/sdk/check_update?pid=7094553681491663140&uid=1&branch=master&buildId=',
		regex:
			/(?<version>\d+(?:\.\d+)+)\.(?<build>\d+)\/win-ia32\/Resso-\k<version>\.\k<build>-installer\.exe/i,
	},
	urls: [
		'https://sf16-sg-tos.ressocdn.com/obj/haydn-release/stable/{version}.{captures.build}/win-ia32/Resso-{version}.{captures.build}-installer.exe',
	],
});
