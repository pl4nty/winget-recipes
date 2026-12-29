function winLibs(regex: RegExp, file: string, otherFile: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://winlibs.com/',
			regex,
		},
		version: '{version}-{captures.mingw}-r{captures.release}',
		urls: [
			{
				url: `https://github.com/brechtsanders/winlibs_mingw/releases/download/{captures.tag}/winlibs-i686-${file}-dwarf-gcc-{version}-mingw-${otherFile}-{captures.mingw}-r{captures.release}.zip`,
				nestedInstallerMatches: [
					'mingw*/bin/[!w]*.exe',
					'mingw*/bin/w[!l]*.exe',
					'mingw*/bin/wl-[!iu]*.exe',
					'mingw*/bin/wl-info.exe',
				],
			},
			{
				url: `https://github.com/brechtsanders/winlibs_mingw/releases/download/{captures.tag}/winlibs-x86_64-${file}-seh-gcc-{version}-mingw-${otherFile}-{captures.mingw}-r{captures.release}.zip`,
				nestedInstallerMatches: [
					'mingw*/bin/[!w]*.exe',
					'mingw*/bin/w[!l]*.exe',
					'mingw*/bin/wl-[!iu]*.exe',
					'mingw*/bin/wl-info.exe',
				],
			},
		],
	});
}

function posix(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://winlibs.com/',
			regex: new RegExp(
				String.raw`href=[\"']https:\/\/github\.com\/brechtsanders\/winlibs_mingw\/releases\/download\/(?<tag>[^/\"']+)\/winlibs-x86_64-posix-seh-gcc-(?<version>\d+(?:\.\d+)+)-llvm-(?<llvm>\d+(?:\.\d+)+)-mingw-${name}-(?<mingw>\d+(?:\.\d+)+)-r(?<release>\d+)\.zip[\"']`,
				'i',
			),
		},
		version: '{version}-{captures.llvm}-{captures.mingw}-r{captures.release}',
		urls: [
			{
				url: `https://github.com/brechtsanders/winlibs_mingw/releases/download/{captures.tag}/winlibs-i686-posix-dwarf-gcc-{version}-llvm-{captures.llvm}-mingw-${name}-{captures.mingw}-r{captures.release}.zip`,
				nestedInstallerMatches: [
					'mingw*/bin/[!w]*.exe',
					'mingw*/bin/w[!l]*.exe',
					'mingw*/bin/wl-[!iu]*.exe',
					'mingw*/bin/wl-info.exe',
				],
			},
			{
				url: `https://github.com/brechtsanders/winlibs_mingw/releases/download/{captures.tag}/winlibs-x86_64-posix-seh-gcc-{version}-llvm-{captures.llvm}-mingw-${name}-{captures.mingw}-r{captures.release}.zip`,
				nestedInstallerMatches: [
					'mingw*/bin/[!w]*.exe',
					'mingw*/bin/w[!l]*.exe',
					'mingw*/bin/wl-[!iu]*.exe',
					'mingw*/bin/wl-info.exe',
				],
			},
		],
	});
}

export default {
	'BrechtSanders.WinLibs.MCF.UCRT': winLibs(
		/href=[\"']https:\/\/github\.com\/brechtsanders\/winlibs_mingw\/releases\/download\/(?<tag>[^/\"']+)\/winlibs-x86_64-mcf-seh-gcc-(?<version>\d+(?:\.\d+)+)-mingw-w64ucrt-(?<mingw>\d+(?:\.\d+)+)-r(?<release>\d+)\.zip[\"']/i,
		'mcf',
		'w64ucrt',
	),
	'BrechtSanders.WinLibs.POSIX.MSVCRT': winLibs(
		/href=[\"']https:\/\/github\.com\/brechtsanders\/winlibs_mingw\/releases\/download\/(?<tag>[^/\"']+)\/winlibs-x86_64-posix-seh-gcc-(?<version>\d+(?:\.\d+)+)-mingw-w64msvcrt-(?<mingw>\d+(?:\.\d+)+)-r(?<release>\d+)\.zip[\"']/i,
		'posix',
		'w64msvcrt',
	),
	'BrechtSanders.WinLibs.POSIX.MSVCRT.LLVM': posix('w64msvcrt'),
	'BrechtSanders.WinLibs.POSIX.UCRT': winLibs(
		/href=[\"']https:\/\/github\.com\/brechtsanders\/winlibs_mingw\/releases\/download\/(?<tag>[^/\"']+)\/winlibs-x86_64-posix-seh-gcc-(?<version>\d+(?:\.\d+)+)-mingw-w64ucrt-(?<mingw>\d+(?:\.\d+)+)-r(?<release>\d+)\.zip[\"']/i,
		'posix',
		'w64ucrt',
	),
	'BrechtSanders.WinLibs.POSIX.UCRT.LLVM': posix('w64ucrt'),
};
