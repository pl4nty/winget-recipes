export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://github.com/nodchip/tanuki-/releases/download/tanuki-wcsc33-2023-05-04/tanuki-wcsc33.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://github.com/nodchip/tanuki-/releases/download/tanuki-wcsc33-2023-05-04/tanuki-wcsc33.msi',
		header: 'etag',
	},
	replace: true,
});
