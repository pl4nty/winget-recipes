export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://copilot.tencent.com/v2/update?platform=workbuddy-win32-x64-user',
		regex:
			/WorkBuddy-win32-x64-user-(?<version>\d+(?:\.\d+)+)\.(?<build>\d+)-(?<part2>[0-9a-f]+)\.exe/i,
	},
	urls: [
		'https://download.codebuddy.cn/workbuddy/saas/win32-x64-user/WorkBuddy-win32-x64-user-{version}.{captures.build}-{captures.part2}.exe',
	],
});
