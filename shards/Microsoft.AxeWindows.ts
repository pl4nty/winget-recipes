export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'axe-windows',
	},
	urls: [
		{
			url: 'https://github.com/microsoft/axe-windows/releases/download/v{version}/AxeWindowsCLI-{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
