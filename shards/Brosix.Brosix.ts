export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://downloads.brosix.com/builds/official/Brosix_setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://downloads.brosix.com/builds/official/Brosix_setup.exe',
		header: 'etag',
	},
	replace: true,
});
