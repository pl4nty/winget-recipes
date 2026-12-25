export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marticliment',
		repo: 'ElevenClock',
	},
	urls: [
		{
			url: 'https://github.com/marticliment/ElevenClock/releases/download/{version}/ElevenClock.Installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
