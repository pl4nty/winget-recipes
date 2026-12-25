export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://cdn.systweak.com/setups/baps/dmfsetup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://cdn.systweak.com/setups/baps/dmfsetup.exe',
		header: 'etag',
	},
	replace: true,
});
