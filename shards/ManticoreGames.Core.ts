export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://manticoreprod.azureedge.net/builds/CoreLauncherInstall.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://manticoreprod.azureedge.net/builds/CoreLauncherInstall.exe',
		header: 'etag',
	},
	replace: true,
});
