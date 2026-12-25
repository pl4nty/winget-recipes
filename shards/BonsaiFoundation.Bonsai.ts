export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bonsai-rx',
		repo: 'bonsai',
		method: 'api-sort',
	},
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://github.com/bonsai-rx/bonsai/releases/download/{github.rawTag}/Bonsai-{github.rawTag}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
