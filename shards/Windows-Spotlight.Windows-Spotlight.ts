export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'krishna-santosh',
		repo: 'Windows_Spotlight',
	},
	urls: [
		{
			url: 'https://github.com/krishna-santosh/Windows_Spotlight/releases/download/{github.rawTag}/Windows-Spotlight.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
