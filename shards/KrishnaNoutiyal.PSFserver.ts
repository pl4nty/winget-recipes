export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Krishna-Noutiyal',
		repo: 'psf-server',
	},
	urls: [
		{
			url: 'https://github.com/Krishna-Noutiyal/psf-server/releases/download/{github.rawTag}/psfserver.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
