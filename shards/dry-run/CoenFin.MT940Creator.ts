export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://coenfin.nl/bestanden/software/MT940Creatorsetup64bits.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
