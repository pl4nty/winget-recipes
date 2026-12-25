export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://charruasoft.com/products/downloads/charruapacs.zip',
			nestedInstallerMatches: ['charruapacs_install_'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://charruasoft.com/products/downloads/charruapacs.zip',
		header: 'last-modified',
	},
	replace: true,
});
