export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tda45',
		repo: 'TPulse',
	},
	urls: [
		{
			url: 'https://github.com/tda45/TPulse/releases/download/{version}/TPulse_Windows_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
