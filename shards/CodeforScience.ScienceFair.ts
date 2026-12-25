export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sciencefair-land',
		repo: 'sciencefair',
	},
	urls: [
		{
			url: 'https://github.com/sciencefair-land/sciencefair/releases/download/{github.rawTag}/sciencefair-setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
