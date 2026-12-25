export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mihai-valentin',
		repo: 'wsly',
	},
	urls: [
		{
			url: 'https://github.com/mihai-valentin/wsly/releases/download/{github.rawTag}/wsly-{version}-setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
