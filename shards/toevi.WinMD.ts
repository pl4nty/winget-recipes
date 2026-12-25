export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'toevi',
		repo: 'WinMD',
	},
	urls: [
		{
			url: 'https://github.com/toevi/WinMD/releases/download/{github.rawTag}/WinMD-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
