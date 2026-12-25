export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gildas',
		repo: 'bitbucket-cli',
	},
	urls: [
		'https://github.com/gildas/bitbucket-cli/releases/download/v{version}/bitbucket-cli-{version}-windows-amd64.zip',
		'https://github.com/gildas/bitbucket-cli/releases/download/v{version}/bitbucket-cli-{version}-windows-arm64.zip',
	],
});
