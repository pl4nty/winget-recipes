export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pulsejet',
		repo: 'EdgeAndBingDeflector',
	},
	urls: [
		{
			url: 'https://github.com/pulsejet/EdgeAndBingDeflector/releases/download/{github.rawTag}/EdgeAndBingDeflector.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
