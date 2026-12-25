export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ytmdesktop',
		repo: 'ytmdesktop',
	},
	urls: [
		{
			url: 'https://github.com/ytmdesktop/ytmdesktop/releases/download/v{version}/YouTube.Music.Desktop.App-{version}.Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
