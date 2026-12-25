export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://releases.reincubate.com/dmge-latest.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://releases.reincubate.com/dmge-latest.exe',
		header: 'etag',
	},
});
