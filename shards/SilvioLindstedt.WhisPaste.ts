export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'whispaste',
		repo: 'whispaste',
	},
	urls: [
		{
			url: 'https://github.com/whispaste/whispaste/releases/download/v{version}/WhisPaste-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
