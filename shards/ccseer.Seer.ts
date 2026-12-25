export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ccseer',
		repo: 'Seer',
	},
	urls: [
		{
			url: 'https://github.com/ccseer/Seer/releases/download/{github.rawTag}/Seer-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
