export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jamiepine',
		repo: 'cache-monkey',
	},
	urls: [
		{
			url: 'https://github.com/jamiepine/cache-monkey/releases/download/{github.rawTag}/cache-monkey-setup-{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
