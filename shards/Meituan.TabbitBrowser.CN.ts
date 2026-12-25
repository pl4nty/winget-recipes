export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.tabbit.com/api/v0/upgrade/latest?from=website',
		regex:
			/"version":"(?<version>(?<short>\d+\.\d+\.\d+)\.\d+)","sparkle_version":\d+,"download_url":"[^"]*","file_length":\d+,"platform":"windows"/i,
	},
	urls: [
		'https://releases.tabbit-ai.com/upgrade/windows/stable_x64_cn/Tabbit%20Browser_stable_x64_cn_{captures.short}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.tabbit.com/docs/zh-CN/whats-new',
	},
});
