export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aglab2',
		repo: 'SM64StarDisplay',
	},
	urls: [
		{
			url: 'https://github.com/aglab2/SM64StarDisplay/releases/download/{github.rawTag}/StarManager.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
