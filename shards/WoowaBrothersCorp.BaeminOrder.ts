export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://omg-cdn.woowa.in/latest/setup',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://omg-cdn.woowa.in/latest/setup',
		header: 'etag',
	},
	replace: true,
});
