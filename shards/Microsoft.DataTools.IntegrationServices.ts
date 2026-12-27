export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery?api-version=3.0-preview.1',
		method: 'post',
		body: {
			filters: [
				{
					criteria: [
						{
							filterType: 7,
							value: 'SSIS.MicrosoftDataToolsIntegrationServices',
						},
					],
				},
			],
			flags: 914,
		},
		path: 'results.0.extensions.0.versions.0.version',
	},
	version: {
		source: 'product',
	},
	urls: ['results.0.extensions.0.versions.0.files.0.source'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
