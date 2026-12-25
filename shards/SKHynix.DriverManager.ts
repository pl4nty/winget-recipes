export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ssd.skhynix.com/download/',
		regex:
			/\/download\/driver_manager\/DriveManager-C(?<version>\d+(?:\.\d+)+)-windows-installer-x64\.exe/i,
	},
	urls: [
		{
			url: 'https://ssd.skhynix.com/download/driver_manager/DriveManager-C{version}-windows-installer-x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
