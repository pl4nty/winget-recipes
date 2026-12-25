export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://acrosync.com/windows.html',
		regex: /acrosync_installer_win64_(?<version>\d+(?:\.\d+)+)_(?<build>\d+)\.exe/i,
	},
	version: '{version}.{captures.build}',
	urls: [
		{
			url: 'https://acrosync.com/win32/acrosync_installer_win64_{version}_{captures.build}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://acrosync.com/win32/acrosync_installer_win32_{version}_{captures.build}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
