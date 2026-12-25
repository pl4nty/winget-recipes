export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.startrekfleetcommand.com/',
		regex:
			/xlauncher-builds\/launcher_builds\/(?<version>\d+)\/(?<build>\d+)\/prod\/STFC_installer\.exe/i,
	},
	urls: [
		{
			url: 'https://installer.launcher.xsolla.com/xlauncher-builds/launcher_builds/{version}/{captures.build}/prod/STFC_installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
