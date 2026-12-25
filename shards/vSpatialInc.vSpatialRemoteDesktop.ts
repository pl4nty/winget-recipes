export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://downloads.vspatial.com/dl1/vSpatialRemoteWindowsSetup_release.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://downloads.vspatial.com/dl1/vSpatialRemoteWindowsSetup_release.exe',
		header: 'etag',
	},
	replace: true,
});
