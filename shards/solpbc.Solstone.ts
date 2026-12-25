export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'solpbc',
		repo: 'solstone-windows',
	},
	urls: [
		{
			url: 'https://github.com/solpbc/solstone-windows/releases/download/v{version}/solstone-setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
