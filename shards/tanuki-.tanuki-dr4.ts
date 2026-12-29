export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://github.com/nodchip/tanuki-/releases/download/tanuki-dr4/tanuki-dr4.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://github.com/nodchip/tanuki-/releases/download/tanuki-dr4/tanuki-dr4.msi',
		header: 'etag',
	},
	replace: true,
});
