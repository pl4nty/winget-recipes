export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.wisecleaner.com/download.html',
		regex:
			/downloads\.wisecleaner\.com\/soft\/WRCFree_(?<version>\d+(?:\.\d+){2})\.(?<build>\d+)\.zip/i,
	},
	urls: [
		{
			url: 'https://downloads.wisecleaner.com/soft/WRCFree_{version}.{captures.build}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
