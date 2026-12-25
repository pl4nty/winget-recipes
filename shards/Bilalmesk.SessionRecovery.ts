export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bilalmesk',
		repo: 'session-recovery',
	},
	urls: [
		{
			url: 'https://github.com/Bilalmesk/session-recovery/releases/download/{github.rawTag}/SessionRecovery-{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
