export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kayapater',
		repo: 'WinKit',
	},
	urls: [
		{
			url: 'https://github.com/kayapater/WinKit/releases/download/{github.rawTag}/WinKit-{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
