export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.lupinho.net/software/HardlinkBackup/ReadMe.txt',
		regex: /\d{4}-\d{2}-\d{2} Version (\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.lupinho.net/software/HardlinkBackup/Current/HardlinkBackupSetup_x86.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.lupinho.net/software/HardlinkBackup/Current/HardlinkBackupSetup_x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.lupinho.net/software/HardlinkBackup/ReadMe.txt',
	},
});
