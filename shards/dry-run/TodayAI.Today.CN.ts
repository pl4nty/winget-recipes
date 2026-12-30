export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://releases.todayai.cn/apps/today/desktop/windows-cn/release/x64/latest.yml',
		regex: /versions\/(?<version>\d+(?:\.\d+)+)\/(?<build>\d+)\//i,
	},
	urls: [
		'https://releases.todayai.cn/apps/today/desktop/windows-cn/release/x64/versions/{version}/{captures.build}/Today-{version}-windows-x64.exe',
		'https://releases.todayai.cn/apps/today/desktop/windows-cn/release/arm64/versions/{version}/{captures.build}/Today-{version}-windows-arm64.exe',
	],
});
