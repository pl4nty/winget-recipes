export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://fwupdater.dl.playstation.net/fwupdater/PlayStationAccessoriesInstaller.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://fwupdater.dl.playstation.net/fwupdater/PlayStationAccessoriesInstaller.exe',
		header: 'etag',
	},
	replace: true,
});
