export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://static.idriveonlinebackup.com/downloads/idrivethin/082925/IDriveWinSetup.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://static.idriveonlinebackup.com/downloads/idrivethin/073025/IDriveWinSetup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://static.idriveonlinebackup.com/downloads/idrivethin/082925/IDriveWinSetup.msi',
		header: 'etag',
	},
	replace: true,
});
