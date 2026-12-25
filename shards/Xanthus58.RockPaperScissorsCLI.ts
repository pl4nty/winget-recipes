export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zephiowl',
		repo: 'Rock-Paper-Scissors-CLI',
	},
	urls: [
		{
			url: 'https://github.com/zephiowl/Rock-Paper-Scissors-CLI/releases/download/{github.rawTag}/Rock.Paper.Scissors.CLI.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
