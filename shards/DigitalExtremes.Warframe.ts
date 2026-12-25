export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://content.warframe.com/dl/Warframe.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://content.warframe.com/dl/Warframe.msi',
		header: 'etag',
	},
	replace: true,
});
