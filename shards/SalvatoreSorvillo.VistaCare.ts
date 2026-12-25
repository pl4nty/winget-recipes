export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SalvatoreSorvillo',
		repo: 'VistaCare',
	},
	urls: [
		{
			url: 'https://github.com/SalvatoreSorvillo/VistaCare/releases/download/v{version}/VistaCare.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
