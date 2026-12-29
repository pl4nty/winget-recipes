export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chaiNNer-org',
		repo: 'chaiNNer',
	},
	urls: [
		{
			url: 'https://github.com/chaiNNer-org/chaiNNer/releases/download/{github.rawTag}/chaiNNer-{version}-windows-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
