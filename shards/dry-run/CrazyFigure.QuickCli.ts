export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CrazyFigure',
		repo: 'QuickCli',
	},
	urls: [
		{
			url: 'https://github.com/CrazyFigure/QuickCli/releases/download/v{version}/QuickCli-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
