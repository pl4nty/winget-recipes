export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'benchdoos',
		repo: 'WeblocOpener',
		tagRegex: /\.0$/,
	},
	urls: [
		{
			url: 'https://github.com/benchdoos/WeblocOpener/releases/download/{github.rawTag}/WeblocOpenerSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
