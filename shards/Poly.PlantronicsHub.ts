export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://downloads.poly.com/headsets/PlantronicsHubInstaller.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://downloads.poly.com/headsets/PlantronicsHubInstaller.exe',
		header: 'etag',
	},
	replace: true,
});
