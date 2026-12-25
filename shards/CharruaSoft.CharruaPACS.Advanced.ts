export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://charruasoft.com/products/downloads/charruapacs_adv.zip',
			nestedInstallerMatches: ['charruapacs_adv_install64_'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://charruasoft.com/products/downloads/charruapacs_adv.zip',
		header: 'last-modified',
	},
	replace: true,
});
