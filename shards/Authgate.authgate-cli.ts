export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TengMengHouy',
		repo: 'authgate-cli',
	},
	urls: [
		{
			url: 'https://github.com/TengMengHouy/authgate-cli/releases/download/{github.rawTag}/AuthgateSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
