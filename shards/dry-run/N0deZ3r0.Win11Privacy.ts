export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'N0deZ3r0',
		repo: 'Win11Privacy',
	},
	urls: [
		{
			url: 'https://github.com/N0deZ3r0/Win11Privacy/releases/download/v{version}/Win11Privacy-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
