export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://dl1.wl-std.ir/WL%20Downloader%20Installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://dl1.wl-std.ir/WL%20Downloader%20Installer.exe',
		header: 'etag',
	},
	replace: true,
});
