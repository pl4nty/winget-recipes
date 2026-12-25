export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marcomolinaleija',
		repo: 'ml-player-releases',
	},
	urls: [
		{
			url: 'https://github.com/marcomolinaleija/ml-player-releases/releases/download/{github.rawTag}/ml-player-setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
