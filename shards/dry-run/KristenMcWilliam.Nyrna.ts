export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Merrit',
		repo: 'nyrna',
	},
	urls: [
		{
			url: 'https://github.com/Merrit/nyrna/releases/download/v{version}/Nyrna-Windows-Installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
