export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flawiddsouza',
		repo: 'Restfox',
	},
	urls: [
		{
			url: 'https://github.com/flawiddsouza/Restfox/releases/download/v{version}/Restfox-{version}.Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
