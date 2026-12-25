export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://relic.space/latest.json',
		path: 'platforms.windows.version',
	},
	urls: [
		{
			url: 'https://relic.space/download/windows/relic-setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
