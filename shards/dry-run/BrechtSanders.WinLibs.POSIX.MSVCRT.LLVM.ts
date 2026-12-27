export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://winlibs.com/',
		regex:
			/href=[\"']https:\/\/github\.com\/brechtsanders\/winlibs_mingw\/releases\/download\/(?<tag>[^/\"']+)\/winlibs-x86_64-posix-seh-gcc-(?<version>\d+(?:\.\d+)+)-llvm-(?<llvm>\d+(?:\.\d+)+)-mingw-w64msvcrt-(?<mingw>\d+(?:\.\d+)+)-r(?<release>\d+)\.zip[\"']/i,
	},
	version: '{version}-{captures.llvm}-{captures.mingw}-r{captures.release}',
	urls: [
		{
			url: 'https://github.com/brechtsanders/winlibs_mingw/releases/download/{captures.tag}/winlibs-i686-posix-dwarf-gcc-{version}-llvm-{captures.llvm}-mingw-w64msvcrt-{captures.mingw}-r{captures.release}.zip',
			nestedInstallerMatches: [
				'mingw*/bin/[!w]*.exe',
				'mingw*/bin/w[!l]*.exe',
				'mingw*/bin/wl-[!iu]*.exe',
				'mingw*/bin/wl-info.exe',
			],
		},
		{
			url: 'https://github.com/brechtsanders/winlibs_mingw/releases/download/{captures.tag}/winlibs-x86_64-posix-seh-gcc-{version}-llvm-{captures.llvm}-mingw-w64msvcrt-{captures.mingw}-r{captures.release}.zip',
			nestedInstallerMatches: [
				'mingw*/bin/[!w]*.exe',
				'mingw*/bin/w[!l]*.exe',
				'mingw*/bin/wl-[!iu]*.exe',
				'mingw*/bin/wl-info.exe',
			],
		},
	],
});
