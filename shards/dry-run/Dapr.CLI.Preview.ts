export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dapr',
		repo: 'cli',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		{
			url: 'https://github.com/dapr/cli/releases/download/v{version}/dapr.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
