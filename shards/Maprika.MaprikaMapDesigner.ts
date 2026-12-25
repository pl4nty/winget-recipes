export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.maprika.com/designer/MaprikaMapDesigner.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.maprika.com/designer/MaprikaMapDesigner.msi',
		header: 'etag',
	},
});
