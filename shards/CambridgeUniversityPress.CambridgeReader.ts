export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://elevate.cambridge.org/desktopreader/cambridgereader.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://elevate.cambridge.org/desktopreader/cambridgereader.exe',
		header: 'last-modified',
	},
	replace: true,
});
