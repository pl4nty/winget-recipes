export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pavels',
		repo: 'spektrum',
	},
	urls: [
		{
			url: 'https://github.com/pavels/spektrum/releases/download/{github.rawTag}/spektrum-win64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
