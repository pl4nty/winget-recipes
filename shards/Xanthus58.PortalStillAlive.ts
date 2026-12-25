export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zephiowl',
		repo: 'Portal-Still-Alive',
	},
	urls: [
		{
			url: 'https://github.com/zephiowl/Portal-Still-Alive/releases/download/{github.rawTag}/Still.Alive.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
