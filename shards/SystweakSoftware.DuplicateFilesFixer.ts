export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://cdn.systweak.com/setups/dffw/baps/dffsetupg_dffw-site.exe?of=dffsetupg_.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://cdn.systweak.com/setups/dffw/baps/dffsetupg_dffw-site.exe?of=dffsetupg_.exe',
		header: 'etag',
	},
	replace: true,
});
