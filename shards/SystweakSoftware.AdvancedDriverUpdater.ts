export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://cdn.systweak.com/setups/baps/adug_systweak-default.exe?of=adug.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://cdn.systweak.com/setups/baps/adug_systweak-default.exe?of=adug.exe',
		header: 'etag',
	},
	replace: true,
});
