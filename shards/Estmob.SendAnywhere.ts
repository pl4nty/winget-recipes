export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://update.send-anywhere.com/downloads/x64/latest.yml',
		path: 'version',
	},
	urls: [
		{
			url: 'https://update.send-anywhere.com/downloads/x64/{data.files.0.url}',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://update.send-anywhere.com/downloads/{data.files.0.url}',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
