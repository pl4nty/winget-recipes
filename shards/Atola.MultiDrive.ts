export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://multidrive.io/download',
		regex:
			/https:\/\/dl\.atola\.com\/multidrive\/MultiDriveSetup_(?<setup>\d+(?:\.\d+)+)\.exe[\s\S]*?https:\/\/dl\.atola\.com\/multidrive\/MultiDrive_(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		{
			url: 'https://dl.atola.com/multidrive/MultiDriveSetup_{captures.setup}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://dl.atola.com/multidrive/MultiDrive_{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['MultiDrive.exe', 'mdcli.exe', 'mdupdater.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://multidrive.io/changelog',
	},
});
