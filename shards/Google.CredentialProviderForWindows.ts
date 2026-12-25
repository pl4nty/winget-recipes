export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://dl.google.com/credentialprovider/gcpwstandaloneenterprise64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://dl.google.com/credentialprovider/gcpwstandaloneenterprise.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://dl.google.com/credentialprovider/gcpwstandaloneenterprise64.msi',
		header: 'etag',
	},
	replace: true,
});
