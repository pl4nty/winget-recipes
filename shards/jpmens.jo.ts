export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jpmens',
		repo: 'jo',
	},
	urls: [
		{
			url: 'https://github.com/jpmens/jo/releases/download/{github.rawTag}/jo-{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
