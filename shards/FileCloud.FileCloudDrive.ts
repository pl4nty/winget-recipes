export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://downloads.filecloud.com/tonido/live/installer/x86-win32/FileCloudDrive2eSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://downloads.filecloud.com/tonido/live/installer/x86-win32/FileCloudDrive2eSetup.exe',
		header: 'etag',
	},
	replace: true,
});
