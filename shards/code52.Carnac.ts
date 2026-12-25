export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Code52',
		repo: 'carnac',
	},
	urls: [
		{
			url: 'https://github.com/Code52/carnac/releases/download/{github.rawTag}/Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
