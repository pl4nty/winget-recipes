export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FreeterApp',
		repo: 'v1-releases',
	},
	urls: [
		{
			url: 'https://github.com/FreeterApp/v1-releases/releases/download/{github.rawTag}/FreeterSetup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
