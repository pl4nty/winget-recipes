export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://download.keepersecurity.com/forcefield/keeperforcefield.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://download.keepersecurity.com/forcefield/arm64/keeperforcefield.msi',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.keepersecurity.com/forcefield/keeperforcefield.msi',
		header: 'etag',
	},
	replace: true,
});
