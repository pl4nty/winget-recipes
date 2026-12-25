export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'emgeka',
		repo: 'mk212-driveglow',
	},
	urls: [
		{
			url: 'https://github.com/emgeka/mk212-driveglow/releases/download/{github.rawTag}/MK212-DriveGlow-Setup-v{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
