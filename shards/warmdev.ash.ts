export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'warmdev17',
		repo: 'ash',
	},
	urls: [
		{
			url: 'https://github.com/warmdev17/ash/releases/download/{github.rawTag}/ash-installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
