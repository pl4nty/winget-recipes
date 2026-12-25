export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Yukhnevich',
		repo: 'BrightnessSync',
	},
	urls: [
		{
			url: 'https://github.com/Yukhnevich/BrightnessSync/releases/download/{github.rawTag}/BrightnessSync.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
