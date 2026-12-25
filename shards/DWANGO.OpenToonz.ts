export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'opentoonz',
		repo: 'opentoonz',
	},
	urls: [
		{
			url: 'https://github.com/opentoonz/opentoonz/releases/download/{github.rawTag}/OpenToonzSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
