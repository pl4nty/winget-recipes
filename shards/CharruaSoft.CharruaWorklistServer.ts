export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://charruasoft.com/products/downloads/worklist.zip',
			nestedInstallerMatches: ['WLS_install.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://charruasoft.com/products/downloads/worklist.zip',
		header: 'last-modified',
	},
	replace: true,
});
