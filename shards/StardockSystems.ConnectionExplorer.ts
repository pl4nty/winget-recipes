export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://stardock.cachefly.net/software/ConnectionExplorer/v1/ConnectionExplorer_setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://stardock.cachefly.net/software/ConnectionExplorer/v1/ConnectionExplorer_setup.exe',
		header: 'etag',
	},
});
