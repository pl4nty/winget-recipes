export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://aurorabuilder.com/downloads/Aurora%20Setup.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://aurorabuilder.com/downloads/Aurora%20Setup.zip',
		header: 'etag',
	},
	replace: true,
});
