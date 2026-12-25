export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://download.voipit.nl/HIPIN/HIPIN.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.voipit.nl/HIPIN/HIPIN.exe',
		header: 'etag',
	},
	replace: true,
});
