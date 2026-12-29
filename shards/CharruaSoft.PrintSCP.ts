export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://charruasoft.com/products/downloads/printscp.zip',
			nestedInstallerMatches: ['printscp_install.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://charruasoft.com/products/downloads/printscp.zip',
		header: 'last-modified',
	},
	replace: true,
});
