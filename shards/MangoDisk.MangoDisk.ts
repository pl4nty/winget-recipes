export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'harry0703',
		repo: 'MangoDisk',
	},
	urls: [
		{
			url: 'https://github.com/harry0703/MangoDisk/releases/download/v{version}/MangoDisk-{version}-windows.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
