export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://update.rode.com/virtual_dev_driver/RODECasterDriver_WIN.zip',
			nestedInstallerMatches: ['RODECasterDriver ('],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://update.rode.com/virtual_dev_driver/RODECasterDriver_WIN.zip',
		header: 'etag',
	},
	replace: true,
});
