export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://regressi.fr/zip/Regressi64.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://regressi.fr/zip/Regressi64.msi',
		header: 'last-modified',
	},
	replace: true,
});
