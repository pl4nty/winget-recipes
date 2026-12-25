export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'leeter',
		repo: 'WinMTR-refresh',
	},
	urls: [
		{
			url: 'https://github.com/leeter/WinMTR-refresh/releases/download/{github.rawTag}/WinMTR_x64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/leeter/WinMTR-refresh/releases/download/{github.rawTag}/WinMTR_Arm64.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
