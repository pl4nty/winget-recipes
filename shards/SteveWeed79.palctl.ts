export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SteveWeed79',
		repo: 'palctl',
	},
	urls: [
		{
			url: 'https://github.com/SteveWeed79/palctl/releases/download/{version}/palctl-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
