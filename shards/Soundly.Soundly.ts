export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://storage.googleapis.com/soundlyapp/soundly-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://storage.googleapis.com/soundlyapp/soundly-setup.exe',
		header: 'etag',
	},
	replace: true,
});
