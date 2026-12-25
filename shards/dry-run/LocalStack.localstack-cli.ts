export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'localstack',
		repo: 'localstack-cli',
	},
	urls: [
		'https://github.com/localstack/localstack-cli/releases/download/v{version}/localstack-cli-{version}-windows-amd64-onefile.zip',
	],
});
