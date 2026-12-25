export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kbralten',
		repo: 'umdt',
	},
	urls: [
		{
			url: 'https://github.com/kbralten/umdt/releases/download/{github.rawTag}/UMDT_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
