export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bergerpascal',
		repo: 'MSIX_Commander',
		tagRegex: /^V/,
	},
	urls: [
		{
			url: 'https://github.com/bergerpascal/MSIX_Commander/releases/download/V{version}/MSIX.Commander_{version}-x64.msix',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/bergerpascal/MSIX_Commander/releases/download/V{version}/MSIX_Commander.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
