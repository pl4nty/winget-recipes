export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.coenfin.nl/bestanden/software/AuditfileConverterSetup64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
