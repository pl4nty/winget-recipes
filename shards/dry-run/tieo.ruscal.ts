export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tieo',
		repo: 'ruscal',
	},
	urls: [
		{
			url: 'https://github.com/tieo/ruscal/releases/download/v{version}/ruscal-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
