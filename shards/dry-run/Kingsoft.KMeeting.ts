export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://meeting.kdocs.cn/api/v1/app/version?os=win&app=meeting&try_get_gray=true',
		regex: /(?<build>[\d._]+)\/kmeeting_(?<version>\d+(?:\.\d+)+)\.(?<part2>\d+)_ia32\.exe/i,
	},
	urls: [
		'https://kmeeting.wpscdn.cn/desktop/{captures.build}/kmeeting_{version}.{captures.part2}_ia32.exe',
	],
});
