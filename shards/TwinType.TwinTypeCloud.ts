export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://cloud-api.twintype.co/api/downloads/latest',
		path: 'windows.version',
	},
	urls: [
		{
			url: 'https://cloud-api.twintype.co/api/downloads/version/windows/{version}',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://cloud-api.twintype.co/api/downloads/blob/windows',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
