export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://static.zorustech.com/downloads/ZorusInstaller.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://static.zorustech.com/downloads/ZorusInstaller.exe',
		header: 'etag',
	},
});
