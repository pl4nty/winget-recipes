export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dyad-sh',
		repo: 'dyad',
	},
	urls: [
		{
			url: 'https://github.com/dyad-sh/dyad/releases/download/{github.rawTag}/dyad-{version}.Setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
