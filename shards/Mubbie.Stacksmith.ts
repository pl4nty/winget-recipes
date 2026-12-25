export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mubbie',
		repo: 'stacksmith',
	},
	urls: [
		{
			url: 'https://github.com/mubbie/stacksmith/releases/download/{github.rawTag}/stacksmith-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
