export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.douyin.com/downloadpage/pc',
		regex:
			/(?<build>\d+)\/releases\/(?<part2>\d+)\/(?<version>\d+(?:\.\d+)+)\/win32-ia32\/DouyinChat-ia32-douyin\.exe/i,
	},
	urls: [
		'https://lf-impc.douyinstatic.com/obj/tos-aweme-im-pc/{captures.build}/releases/{captures.part2}/{version}/win32-ia32/DouyinChat-ia32-douyin.exe',
		'https://lf-impc.douyinstatic.com/obj/tos-aweme-im-pc/{captures.build}/releases/{captures.part2}/{version}/win32-x64/DouyinChat-x64-douyin.exe',
	],
});
