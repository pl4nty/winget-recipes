export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pigtech-de',
		repo: 'pigcloud-cli',
	},
	urls: [
		'https://github.com/pigtech-de/pigcloud-cli/releases/download/v{version}/pigcloud-{version}-windows-amd64.zip',
		'https://github.com/pigtech-de/pigcloud-cli/releases/download/v{version}/pigcloud-{version}-windows-arm64.zip',
	],
});
