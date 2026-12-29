export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.douyin.com/downloadpage/pc',
		regex:
			/(?<build>\d+)\/releases\/(?<part2>\d+)\/(?<version>\d+(?:\.\d+)+)\/win32-ia32\/douyin-v\k<version>-win32-ia32-douyin\.exe/i,
	},
	urls: [
		'https://lf-douyin-pc-web.douyinstatic.com/obj/douyin-pc-web/douyin-pc-client/{captures.build}/releases/{captures.part2}/{version}/win32-ia32/douyin-v{version}-win32-ia32-douyin.exe',
	],
});
