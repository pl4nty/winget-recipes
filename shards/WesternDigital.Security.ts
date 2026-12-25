export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://downloads.wdc.com/wdapp/WDSecurity_WIN.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['WDSecuritySetup.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://downloads.wdc.com/wdapp/WDSecurity_WIN.zip',
		header: 'etag',
	},
	replace: true,
});
