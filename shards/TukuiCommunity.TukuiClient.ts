export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.tukui.org/v1/client/version',
		path: 'version',
	},
	urls: [
		{
			url: 'https://api.tukui.org/v1/client/windows-msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	replace: true,
});
