export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sirredbeard',
		repo: 'wslinternals',
	},
	urls: [
		{
			url: 'https://github.com/sirredbeard/wslinternals/releases/download/{github.rawTag}/{github.rawTag}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
