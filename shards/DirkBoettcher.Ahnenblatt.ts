export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.ahnenblatt.de/downloads/absetup4.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.ahnenblatt.de/downloads/absetup4.exe',
		header: 'last-modified',
	},
	replace: true,
});
