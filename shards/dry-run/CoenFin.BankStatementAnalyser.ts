export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://coenfin.nl/bestanden/software/BankStatementAnalyser64setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
