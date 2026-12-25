export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.softmaker.net/down/freeoffice2024.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.softmaker.net/down/freeoffice2024.msi',
		header: 'etag',
	},
	replace: true,
});
