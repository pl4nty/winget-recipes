export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://sky.telia.no/desktop/download/windows/teliasky/release',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://sky.telia.no/desktop/download/windows/teliasky/release',
		header: 'content-length',
	},
	replace: true,
});
