export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NanoVNA-Saver',
		repo: 'nanovna-saver',
	},
	urls: [
		{
			url: 'https://github.com/NanoVNA-Saver/nanovna-saver/releases/download/{github.rawTag}/NanoVNASaver.x64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
