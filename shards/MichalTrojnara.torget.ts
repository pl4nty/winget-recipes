export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mtrojnar',
		repo: 'torget',
	},
	urls: [
		{
			url: 'https://github.com/mtrojnar/torget/releases/download/{github.rawTag}/torget.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
