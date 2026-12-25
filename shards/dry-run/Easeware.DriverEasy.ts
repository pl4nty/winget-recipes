export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://download.drivereasy.com/DriverEasy_Setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://download.drivereasy.com/DriverEasy_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.drivereasy.com/DriverEasy_Setup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.drivereasy.com/blog/',
	},
	replace: true,
});
