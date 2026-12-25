export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.pollyspeople.net/downloads/sysrecycle.zip',
			nestedInstallerMatches: ['SysRecycle.msi'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.pollyspeople.net/downloads/sysrecycle.zip',
		header: 'etag',
	},
	replace: true,
});
