export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://static.idriveonlinebackup.com/downloads/version_win.js',
		regex:
			/win_ver="Version (?<version>\d+(?:\.\d+)+)"[\s\S]*?\/downloads\/(?<dir>\d+)\/IDriveWinSetup\.exe/i,
	},
	urls: [
		{
			url: 'https://static.idriveonlinebackup.com/downloads/msi/{captures.dir}/IDriveWinSetup.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://static.idriveonlinebackup.com/downloads/{captures.dir}/IDriveWinSetup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
