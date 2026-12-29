export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'circuitdiagram',
		repo: 'circuitdiagram',
	},
	urls: [
		{
			url: 'https://github.com/circuitdiagram/circuitdiagram/releases/download/{github.rawTag}/Setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
