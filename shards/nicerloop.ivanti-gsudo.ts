export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nicerloop',
		repo: 'ivanti-self-elevate',
	},
	urls: [
		{
			url: 'https://github.com/nicerloop/ivanti-self-elevate/releases/download/{github.rawTag}/gsudo.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
