export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://downloads.jam-software.de/treesize_free/TreeSizeFreeSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://downloads.jam-software.de/treesize_free/TreeSizeFreeSetup.exe',
		header: 'etag',
	},
});
