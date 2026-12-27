export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sparshsam',
		repo: 'openreader',
	},
	urls: [
		{
			url: 'https://github.com/sparshsam/openreader/releases/download/v{version}/OpenReader-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
