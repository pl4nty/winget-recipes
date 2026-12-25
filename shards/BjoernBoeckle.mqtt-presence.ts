export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bjoernboeckle',
		repo: 'mqtt-presence',
	},
	urls: [
		{
			url: 'https://github.com/bjoernboeckle/mqtt-presence/releases/download/{github.rawTag}/mqtt-presence-{github.rawTag}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
