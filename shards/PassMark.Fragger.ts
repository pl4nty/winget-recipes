export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.passmark.com/downloads/fragger-setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.passmark.com/downloads/fragger-setup.exe',
		header: 'etag',
	},
	replace: true,
});
