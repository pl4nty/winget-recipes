export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://buildbot.libretro.com/stable/',
		regex: /href="\/stable\/(\d+(?:\.\d+)+)\/"/i,
	},
	urls: [
		'https://buildbot.libretro.com/stable/{version}/windows/x86/RetroArch-Win32-setup.exe',
		'https://buildbot.libretro.com/stable/{version}/windows/x86_64/RetroArch-Win64-setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/libretro/RetroArch/releases/tag/v{version}',
	},
});
